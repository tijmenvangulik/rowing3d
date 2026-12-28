/**
 * Shows the open source 3D rowing game Stillwater and lets the ergometer move the boat.
 * Original game by traverseda: https://traverseda.github.io/rowing/
 * The version for Ergometer Space: https://github.com/tijmenvangulik/rowing3d (AGPL-3.0)
 *
 * The game runs in an iframe. This plugin sends it the rowing data with postMessage, the game answers with a "ready"
 * message each time it is (re)loaded (see src/ergometer.ts in the game). The game and this plugin are hosted together.
 */
namespace tijmenvangulik_rowing3d {

    const PLUGIN_ID = 'tijmenvangulik_rowing3d';
    const WIDGET_ID = 'tijmenvangulik_rowing3d_game';
    const ORIGINAL_URL = 'https://traverseda.github.io/rowing/';
    const SOURCE_URL = 'https://github.com/tijmenvangulik/rowing3d';
    const GAME_URL = 'https://tijmenvangulik.github.io/rowing3d/';
    /** a number, because the const enum pm3.StrokePhase does not exist when the app runs */
    const DRIVE = 2;

    /** a plugin that was installed from a local web site uses the game of that web site, otherwise it is GAME_URL */
    function gameUrl(): string {
        for (let i = 0; i < app.plugins.itemCount; i++) {
            const item = app.plugins.getItem(i);
            const local = item.id == PLUGIN_ID &&
                /^(https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?\/(?:.*\/)?)plugin\/Rowing3dGame\.json$/.exec(item.url || '');
            if (local) return local[1];
        }
        return GAME_URL;
    }

    class Rowing3dWidget extends ergometerWidgets.ErgometerWidget {
        private _frame: HTMLIFrameElement;
        private _strokeData: pm3.StrokeData;
        private _strokeCount = 0;
        /** the monitor sends stroke phases, otherwise the strokes come from the stroke count */
        private _hasPhases = false;
        private _messageHandler = (event: MessageEvent) => this.gameMessage(event);
        private _fullScreenHandler = () => this.fullScreenChanged();
        private _keyHandler = (event: KeyboardEvent) => {
            if (event.key == 'Escape' && this.$container) this.setFilled(false);
        };

        constructor(controller: dashboard.Controller) {
            super(controller);
            this.caption = '3D rowing game';
            this.defaultWidth = 6;
            this.defaultHeight = 14;
        }

        public initControl() {
            super.initControl();
            this.$container.append(`
              <div class="rowing3d">
                <div class="rowing3d-start" style="background-image:linear-gradient(#0c1e2b66,#0c1e2bcc),url('${gameUrl()}thumbnails/Aurora.jpg')">
                  <button type="button" class="btn btn-primary btn-lg rowing3d-play"><i class="ti-player-play"></i> Start the 3D game</button>
                  <div class="rowing3d-credit">
                    <b>Stillwater</b>, original game by traverseda:
                    <a href="${ORIGINAL_URL}" target="_blank" rel="noopener">traverseda.github.io/rowing</a><br>
                    Open source (AGPL-3.0): <a href="${SOURCE_URL}" target="_blank" rel="noopener">source code</a>
                  </div>
                </div>
                <button type="button" class="rowing3d-fullscreen" title="Full screen" aria-label="Full screen"><i class="ti-arrows-maximize"></i></button>
              </div>`);
            this.$container.find('.rowing3d-play').on('click', () => this.startGame());
            this.$container.find('.rowing3d-fullscreen').on('click', () => this.toggleFullScreen());
        }

        public loaded() {
            super.loaded();
            pm3.monitor.pubsubs.subStrokeDataUpdate(this, this.strokeDataUpdate);
            pm3.monitor.pubsubs.subNewStrokePhase(this, this.newStrokePhase);
            window.addEventListener('message', this._messageHandler);
            document.addEventListener('fullscreenchange', this._fullScreenHandler);
            document.addEventListener('keydown', this._keyHandler);
        }

        public beforeUnload() {
            super.beforeUnload();
            pm3.monitor.pubsubs.unsubStrokeDataUpdate(this, this.strokeDataUpdate);
            pm3.monitor.pubsubs.unsubNewStrokePhase(this, this.newStrokePhase);
            window.removeEventListener('message', this._messageHandler);
            document.removeEventListener('fullscreenchange', this._fullScreenHandler);
            document.removeEventListener('keydown', this._keyHandler);
            if (this.isFullScreen()) document.exitFullscreen();
            if (this._frame) {
                this._frame.remove();
                this._frame = null;
            }
        }

        //------------------------------- the game -------------------------------
        private startGame() {
            if (this._frame) return;
            const frame = document.createElement('iframe');
            frame.title = '3D rowing game Stillwater';
            frame.setAttribute('allow', 'autoplay; xr-spatial-tracking; gamepad');
            frame.src = gameUrl();
            this._frame = frame;
            this.$container.find('.rowing3d').prepend(frame);
            this.$container.find('.rowing3d-start').hide();
        }

        private gameMessage(event: MessageEvent) {
            if (!this._frame || event.source !== this._frame.contentWindow) return;
            if (event.data && event.data.source === 'rowing3d' && event.data.type === 'ready') this.sendData();
        }

        private send(message: { [name: string]: any }) {
            if (!this._frame || !this._frame.contentWindow) return;
            message.target = 'rowing3d';
            this._frame.contentWindow.postMessage(message, new URL(gameUrl()).origin);
        }

        private sendData() {
            const data = this._strokeData;
            if (!data) return;
            this.send({
                type: 'data',
                speed: data.speed || 0,
                distance: data.distance || 0,
                strokesPerMinute: data.strokesPerMinute || 0,
                strokeCount: data.strokeCount || 0
            });
        }

        //------------------------------- rowing data -------------------------------
        public strokeDataUpdate(strokeData: pm3.StrokeData) {
            this._strokeData = strokeData;
            this.sendData();
            const count = strokeData.strokeCount || 0;
            if (!this._hasPhases && count > this._strokeCount) this.send({type: 'stroke'});
            this._strokeCount = count;
        }

        public newStrokePhase(phase: pm3.StrokePhase, duration: number) {
            if (<number>phase != DRIVE) return;
            this._hasPhases = true;
            this.send({type: 'stroke'});
        }

        //------------------------------- full screen -------------------------------
        private get gameElement(): HTMLElement {
            return this.$container.find('.rowing3d')[0];
        }

        private isFullScreen(): boolean {
            return !!document.fullscreenElement && document.fullscreenElement === this.gameElement;
        }

        private toggleFullScreen() {
            this.startGame();
            const element = this.gameElement;
            if (this.isFullScreen()) document.exitFullscreen();
            else if (element.classList.contains('rowing3d-filled')) this.setFilled(false);
            else {
                //the iPhone has no full screen for a part of a page and some browsers in an app never answer:
                //fill the window of the app
                const fill = () => {
                    if (this._frame && !this.isFullScreen()) this.setFilled(true);
                };
                if (!element.requestFullscreen) fill();
                else {
                    const timer = setTimeout(fill, 1000);
                    element.requestFullscreen().then(() => clearTimeout(timer), () => {
                        clearTimeout(timer);
                        fill();
                    });
                }
            }
        }

        private setFilled(filled: boolean) {
            $(this.gameElement).toggleClass('rowing3d-filled', filled);
            this.$container.toggleClass('rowing3d-filled-widget', filled);
            this.fullScreenChanged();
        }

        private fullScreenChanged() {
            if (!this.$container || !this.gameElement) return;
            if (this.isFullScreen() && this.gameElement.classList.contains('rowing3d-filled')) this.setFilled(false);
            const active = this.isFullScreen() || this.gameElement.classList.contains('rowing3d-filled');
            const text = active ? 'Exit full screen' : 'Full screen';
            this.$container.find('.rowing3d-fullscreen').attr({title: text, 'aria-label': text})
                .find('i').attr('class', active ? 'ti-x' : 'ti-arrows-maximize');
        }
    }

    class Rowing3dPlugin extends ExternalPlugin {
        public init() {
            dashboard.widgetRegistry().register(Rowing3dWidget, WIDGET_ID, '3D rowing game',
                [ergometerWidgets.MENU_ANIMATION_WIDGET_GROUP],
                'Row through the 3D world of the game Stillwater. The boat goes as fast as you row and follows the route by itself.');
        }

        public remove() {
            dashboard.widgetRegistry().deregister(WIDGET_ID);
        }
    }

    var plugin = new Rowing3dPlugin();
}
