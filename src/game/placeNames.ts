// Stable node IDs also key saves, audio cues, routes and shared links.
// Keep rider-facing names independent of those IDs.
const names:Record<string,Record<string,string>>={
  coral:{
    Airfield:'North Shore',Marina:'East Avenue',Casino:'Pastel Row',Studios:'Deco Row',
    Depot:'West Avenue',Mangroves:'West Point',Lido:'Seafront',Reef:'Shore Road',
    Freight:'West Channel',Market:'Coral Street',Arcade:'Palm Row',Plaza:'Rose Avenue',
    Fishery:'South Row',Stadium:'South Central',Pier:'Bay Street',Yacht:'Sunset East',
    Customs:'West Bay',Keys:'Outer Bay',Dunes:'North Strand',Surf:'Surf Road',
    Crane:'South Bend',Arena:'South Bay',Docks:'West Basin',Shipyard:'Cargo Crane',
  },
  sunspire:{
    Marina:'South Quay',Breakwater:'West Reach',Boathouse:'East Inlet',
    Locks:'Canal End',Library:'Upper Town','Market Square':'Lower Town',Gardens:'Green Rise',
    Orchard:'East Slope',Monastery:'Stone Court',Aqueduct:'High Span',Terraces:'East Descent',
    Sails:'South Reach',Atoll:'Outer Reach',Reef:'Northeast Point','Sea Gate':'West Passage',
    Sandbar:'South Bend','North Beach':'North Shore',Dunes:'West Hill',Lagoon:'East Sound',
  },
  aurora:{
    Mill:'Timber Bend',Shipyard:'West Sound',Observatory:'North Sound',Falls:'Upper Sound',
    Church:'East Fork',Quarry:'Stone Bay',Flume:'West Cut',Dunes:'South Shore',
    Seal:'Seal Sound',Herring:'Herring Bay',Trestle:'Rail Reach',Grotto:'East Bend',
  },
  copper:{
    Ferry:'River Bend',Well:'The Neck',Forge:'Red Cut',Steps:'Arch Reach',Reeds:'East Bend',
    Raven:'Raven Bend',Crown:'Crown Point',Prospect:'Prospect Bend',Chimney:'Red Spires',
  },
  lanterns:{
    Drums:'Festival Bend',Heron:'Heron Reach',Tea:'Tea Lane',Willow:'West Pond',Fan:'South Fan',
    Koi:'Koi Bend',Reed:'East Reach',Lotus:'Lotus Pond',Orchid:'Orchid Way',Fountain:'East End',
    Cedar:'North Bend',Bamboo:'North Reach',Bridge:'Inner Cut',Bath:'West End',
    Spring:'Quiet Bend',Carp:'Carp Reach',Lilies:'South Pond',Mirror:'Mirror Pool',
  },
  crownmere:{
    Banner:'East Moat',Sheep:'Pasture',Drawbridge:'South Gate',Dungeon:'Inner Moat',Harbor:'East Bank',
    Quarry:'Stone Reach',Orchard:'West Bank',Falls:'Far Bend',Abbey:'North Shore',
    Farm:'Green Bank',Vine:'West Rise',Reed:'South Bank',Island:'Outer Loch',Ford:'Mill Reach',
  },
  meridian:{
    Dock:'South Link',Cargo:'Sector C',Lift:'Upper Link',Fuel:'Sector F',Drone:'Delta',Lab:'Sector L',
    Cradle:'Launch Bend',Gate:'Transfer',Relay:'Relay Link',Beacon:'Outer Station',
  },
  monsoon:{
    Rice:'Green Cut',Jackfruit:'Amber Bend',Rainfall:'Rain Reach',
    Silk:'Silk Row',Spice:'Spice Reach',Heron:'Heron Bend',Bamboo:'West Cut',Mango:'Mangrove Bend',Sampan:'Sail Reach',
    Clove:'Clove Reach',Lime:'Lime Bend',Pearl:'Pearl Sound',Reef:'Outer Crossing',
    Sandbar:'Sand Reach',Mudflat:'Low Reach',
  },
}
export function placeName(course:{id:string,scene:string},id:string){
  return course.scene.startsWith('Stillwater/')?names[course.id]?.[id]??id:id
}
