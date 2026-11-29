export interface PlaceItem {
  id: string;
  label: string;
  prompt: string;
}

export const PLACES: PlaceItem[] = [
  { id: "home-interior", label: "Home interior", prompt: "a warm South Indian home interior" },
  { id: "courtyard", label: "Courtyard", prompt: "a traditional courtyard with soft daylight" },
  { id: "beach-kerala", label: "Beach (Kerala)", prompt: "a scenic Kerala beach with gentle waves and palms" },
  { id: "temple-vicinity", label: "Temple vicinity (exterior)", prompt: "respectful exterior near a temple precinct, no sacred interiors" },
  { id: "market", label: "Market", prompt: "a lively local market with colorful stalls" },
  { id: "cafe", label: "Cafe", prompt: "a cozy cafe with warm ambient light" },
  { id: "rainforest", label: "Rainforest", prompt: "a lush rainforest path with filtered green light" },
  { id: "riverside", label: "Riverside", prompt: "a calm riverside with reflective water" },
  { id: "bedroom", label: "Bedroom (tasteful)", prompt: "a tasteful bedroom with soft natural tones" },
  { id: "balcony", label: "Balcony", prompt: "a residential balcony overlooking greenery" },
  { id: "rooftop", label: "Rooftop", prompt: "a rooftop terrace with open sky" },
  { id: "office", label: "Office", prompt: "a modern office workspace" },
  { id: "gym", label: "Gym", prompt: "a clean contemporary gym" },
  { id: "pool", label: "Pool", prompt: "a resort swimming pool with clear water" },
  { id: "park", label: "Park (general)", prompt: "a leafy public park with open paths" },
  { id: "garden", label: "Garden", prompt: "a flowering home garden" },
  { id: "kitchen", label: "Kitchen", prompt: "a lived-in home kitchen" },
  { id: "street", label: "Street", prompt: "a busy town street with everyday life" },
  { id: "station", label: "Station / transit", prompt: "a transit station platform" },
  { id: "library", label: "Library", prompt: "a quiet library with tall shelves" },
  { id: "studio", label: "Art studio", prompt: "a bright art studio" },
  { id: "bathroom", label: "Bathroom (tasteful)", prompt: "a tasteful bathroom with soft steam and calm lighting" },
  { id: "sofa", label: "Living room sofa", prompt: "a cozy living room with a sofa" },
  { id: "hills", label: "Hillside", prompt: "a green hillside trail" },
  { id: "backwaters", label: "Kerala backwaters", prompt: "serene Kerala backwaters with houseboats in the soft distance" },
  { id: "museum", label: "Museum / gallery", prompt: "a quiet museum gallery" },
  { id: "airport", label: "Airport arrivals", prompt: "an airport arrivals hall" },
  { id: "monsoon-street", label: "Monsoon street", prompt: "a rain-washed street during monsoon" },
  { id: "hotel", label: "Hotel room (tasteful)", prompt: "a tasteful hotel room with soft lamps and neat bedding" },
  { id: "boat-house", label: "Boat house", prompt: "inside a quiet boat house" },
  { id: "storeroom", label: "House storeroom", prompt: "a middle-class house storeroom" },
  { id: "mall-office", label: "Mall manager office", prompt: "a manager's office inside a shopping mall" },
  { id: "mall-corridor", label: "Mall security corridor", prompt: "a quiet empty security screening corridor inside a shopping mall" },
  { id: "theater", label: "Movie theater (general)", prompt: "inside a dim movie theater with soft screen glow" },
  { id: "auto-rickshaw", label: "Auto rickshaw", prompt: "inside a crowded auto rickshaw" },
  { id: "waterfall", label: "Private waterfall", prompt: "under a private waterfall with flowing water" },
  { id: "pond", label: "Quiet pond corner", prompt: "a quiet corner of a pond area" },
  { id: "village-path", label: "Village dirt path", prompt: "a red dirt village path under coconut trees" },
  { id: "festival-fair", label: "Festival fairground", prompt: "a tightly packed local festival fairground in the evening" },

  // Couple close / secluded public & tourist corners (alone, no onlookers)
  { id: "theater-back-row", label: "Theatre back row (close sit)", prompt: "dim movie theatre back row, couple sitting very close together in adjacent seats, screen glow only, empty nearby seats, no one noticing them" },
  { id: "theater-side-aisle", label: "Theatre side aisle seats", prompt: "dim movie theatre side-aisle seats, couple sitting tightly together, soft screen light, quiet empty aisle beside them, private from the crowd" },
  { id: "theater-balcony", label: "Theatre balcony seats", prompt: "upper balcony of a dim movie theatre, couple sitting close in a quiet corner row, soft screen glow below, no one looking their way" },
  { id: "park-bench-close", label: "Park bench close sit", prompt: "quiet park bench under trees, couple sitting pressed close together, empty path nearby, leafy cover, no onlookers" },
  { id: "park-standing-trees", label: "Park standing behind trees", prompt: "standing close together behind a thick cluster of park trees, shaded and hidden from the main path, leafy privacy, no one watching" },
  { id: "park-gazebo", label: "Park gazebo corner", prompt: "small park gazebo in a quiet corner, couple close together under the roof, empty surroundings, soft daylight through slats" },
  { id: "park-lake-edge", label: "Park lake edge secluded", prompt: "secluded edge of a park lake away from the walking trail, couple close together, water and reeds screening them, no visitors nearby" },
  { id: "park-night-lamp", label: "Park night under lamp", prompt: "quiet park at night under a single soft lamp, couple standing or sitting close, empty benches around, darkness giving privacy" },
  { id: "tourist-monument-corner", label: "Tourist monument quiet corner", prompt: "quiet outer corner of a tourist monument precinct, away from tour groups, stone wall recess, couple close together, no one seeing them" },
  { id: "tourist-fort-alcove", label: "Fort wall alcove", prompt: "deep stone alcove in an old fort wall at a tourist site, couple tucked close inside the shade, empty corridor beyond, private from visitors" },
  { id: "tourist-viewpoint-rail", label: "Scenic viewpoint rail", prompt: "tourist scenic viewpoint railing at a quiet off-hour, couple standing close at the rail, empty lookout, hills beyond, no crowd" },
  { id: "tourist-palace-corridor", label: "Palace museum side corridor", prompt: "narrow side corridor of a palace museum, soft window light, empty of tourists for a moment, couple standing close against the wall" },
  { id: "tourist-temple-outer", label: "Temple outer quiet colonnade", prompt: "quiet outer colonnade near a temple precinct exterior (not sacred interior), stone pillars, couple close together, no devotees nearby" },
  { id: "tourist-beach-rocks", label: "Beach rock cove (hidden)", prompt: "hidden cove between beach rocks away from the main shore crowd, couple close together, waves audible, no one in sight" },
  { id: "tourist-lighthouse-base", label: "Lighthouse base corner", prompt: "quiet corner at the base of a tourist lighthouse, windy open sky, empty path, couple standing close out of sight of visitors" },
  { id: "mall-stairwell", label: "Mall empty stairwell", prompt: "empty concrete stairwell inside a shopping mall, quiet landing between floors, couple close together, no cameras facing them closely, no shoppers" },
  { id: "mall-parking-corner", label: "Mall parking corner", prompt: "dim quiet corner of a multi-level mall parking garage, couple close between pillars, empty parked cars, no people walking past" },
  { id: "mall-fitting-alcove", label: "Mall quiet fitting alcove", prompt: "quiet outer alcove near store fitting rooms in a mall (public corridor side), soft lights, momentarily empty, couple standing close" },
  { id: "hotel-corridor-end", label: "Hotel corridor dead-end", prompt: "quiet dead-end of a hotel corridor, soft carpet and wall sconces, empty hallway, couple standing close, no guests nearby" },
  { id: "hotel-elevator-lobby", label: "Hotel elevator lobby alone", prompt: "small hotel elevator lobby between floors, soft lighting, momentarily empty, couple standing very close waiting alone" },
  { id: "rooftop-corner-night", label: "Rooftop corner at night", prompt: "dark corner of a residential rooftop at night, city glow in the distance, couple close together, empty terrace, private from street view" },
  { id: "balcony-night-close", label: "Balcony night close", prompt: "residential balcony at night with soft indoor spill light, couple sitting or standing close, neighbor windows dark, private outdoor nook" },
  { id: "bus-stop-night", label: "Empty night bus stop", prompt: "empty night bus stop shelter on a quiet road, couple sitting close on the bench, streetlamp glow, no other passengers" },
  { id: "train-empty-coach", label: "Near-empty train coach", prompt: "near-empty long-distance train coach, couple sitting close by the window, aisle clear, soft daylight, no passengers nearby" },
  { id: "library-stack-aisle", label: "Library stack aisle", prompt: "narrow aisle between tall library book stacks, soft overhead light, empty of other readers, couple standing close between shelves" },
  { id: "office-afterhours", label: "Office after-hours corner", prompt: "quiet office corner after hours, dim desk lamps, empty cubicles, couple close together, no colleagues present" },
  { id: "cafe-corner-booth", label: "Cafe corner booth", prompt: "deep corner booth of a quiet cafe, couple sitting close on the same side, low light, empty neighboring tables" },
  { id: "restaurant-private-nook", label: "Restaurant private nook", prompt: "semi-private nook table in a restaurant, curtain or partition giving privacy, couple sitting close, soft warm light" },
  { id: "garden-hedge-nook", label: "Garden hedge nook", prompt: "hidden nook behind tall garden hedges, soft filtered light, couple close together, screened from the house and path" },
  { id: "stairwell-apartment", label: "Apartment stair landing", prompt: "quiet apartment building stair landing between floors, couple standing close against the wall, empty stairs above and below" },
  { id: "underpass-quiet", label: "Quiet pedestrian underpass", prompt: "quiet pedestrian underpass with soft tunnel light, couple standing close against the tiled wall, empty of passersby" },
  { id: "bridge-pillar-shadow", label: "Bridge pillar shadow", prompt: "shadowed space beside a bridge pillar away from the walkway, couple close together, river below, no pedestrians nearby" },
  { id: "hill-view-pullout", label: "Hill road viewpoint pullout", prompt: "quiet hill-road viewpoint pullout off a tourist route, couple close at the rail or car side, empty lookout, misty hills" },
  { id: "backwaters-jetty-end", label: "Backwaters jetty end", prompt: "far end of a quiet Kerala backwaters jetty, couple sitting or standing close, still water, no boats docking nearby" },
  { id: "temple-pond-ghats-quiet", label: "Quiet temple pond ghat", prompt: "quiet stretch of temple pond steps (exterior ghat), soft evening light, couple close together, no crowd on that side" },
  { id: "zoo-shaded-path", label: "Zoo shaded side path", prompt: "shaded side path at a zoo or botanical garden away from main exhibits, couple standing close, empty benches, leafy cover" },
  { id: "amusement-queue-shade", label: "Amusement park shade corner", prompt: "quiet shaded corner beside an amusement park queue area during a lull, couple close together, no crowd looking their way" },
  { id: "church-courtyard-alcove", label: "Church courtyard alcove", prompt: "quiet alcove in an old church courtyard exterior, stone benches, soft light, couple sitting close, empty yard" },
  { id: "campus-behind-building", label: "Campus behind building", prompt: "quiet space behind a college campus building, soft shade, empty service path, couple standing close, no students nearby" },
  { id: "petrol-pump-back", label: "Petrol pump back lane", prompt: "quiet back lane behind a petrol pump at night, soft sodium light, couple close near a wall, no customers around" },


  // More secluded couple spots — transit, retail, nature, vehicles, festivals, work, coastal
  { id: "cinema-box-office-side", label: "Cinema box-office side wall", prompt: "quiet side wall beside a cinema box office during a lull, soft lobby light, couple standing close, no queue around them" },
  { id: "cinema-restroom-corridor", label: "Cinema restroom corridor", prompt: "dim corridor outside cinema restrooms, soft red exit glow, momentarily empty, couple standing close against the wall" },
  { id: "multiplex-food-court-nook", label: "Multiplex food-court nook", prompt: "quiet corner table in a multiplex food court between shows, couple sitting close, empty neighboring seats, soft overhead light" },
  { id: "park-jogger-track-bend", label: "Park jogger-track blind bend", prompt: "blind bend on a park jogging track behind bushes, couple standing close off the path, no joggers in sight" },
  { id: "park-kids-area-closed", label: "Park play-area closed side", prompt: "quiet side of a closed playground area in a park after hours, empty swings in soft distance, couple close together, no families nearby" },
  { id: "botanical-greenhouse-aisle", label: "Botanical greenhouse aisle", prompt: "humid botanical greenhouse aisle dense with plants, couple standing close between leafy shelves, misty glass, no other visitors" },
  { id: "rose-garden-arch", label: "Rose garden arch nook", prompt: "rose garden archway forming a private nook, soft petal light, couple close under the arch, empty paths around" },
  { id: "zoo-nocturnal-house", label: "Zoo dark exhibit corner", prompt: "dim corner of a zoo nocturnal-house walkway, soft blue light, couple standing close, empty of other visitors for a moment" },
  { id: "aquarium-tunnel-bend", label: "Aquarium tunnel bend", prompt: "curved aquarium tunnel with blue water light, couple close at a quiet bend, fish overhead, no crowd behind them" },
  { id: "museum-stair-landing", label: "Museum stair landing", prompt: "wide museum stair landing between floors, soft skylight, couple standing close at the rail corner, empty stairs" },
  { id: "art-gallery-alcove", label: "Art gallery alcove", prompt: "small alcove in a contemporary art gallery, soft spotlights, couple close against a blank wall between exhibits, no viewers nearby" },
  { id: "science-centre-exhibit-gap", label: "Science centre exhibit gap", prompt: "narrow gap between large science-centre exhibits, soft interactive glow, couple tucked close, empty aisle" },
  { id: "planetarium-exit-hall", label: "Planetarium exit hall", prompt: "quiet planetarium exit hall after a show, dim starry carpet light, couple standing close, thinning crowd already gone" },
  { id: "stadium-concourse-empty", label: "Stadium empty concourse", prompt: "empty stadium concourse between sections, concrete and soft daylight, couple close against a pillar, no fans nearby" },
  { id: "cricket-stand-upper", label: "Upper cricket stand alone", prompt: "nearly empty upper cricket stadium stand, couple sitting close on plastic seats, field far below, no spectators beside them" },
  { id: "temple-prasadam-back", label: "Temple prasadam back lane", prompt: "quiet back lane near temple prasadam counters (exterior only), soft steam and shade, couple standing close, no queue" },
  { id: "temple-shoe-stand-side", label: "Temple shoe-stand side", prompt: "side of temple shoe-stand area away from devotees, soft outdoor light, couple close near a pillar, respectful exterior only" },
  { id: "church-bell-tower-base", label: "Church bell-tower base", prompt: "quiet base of an old church bell tower exterior, stone shade, couple standing close, empty courtyard" },
  { id: "mosque-courtyard-side", label: "Mosque courtyard side arcade", prompt: "quiet side arcade of a mosque courtyard exterior (public outer area), soft arches, couple standing close respectfully, empty walkway" },
  { id: "gurdwara-langar-side", label: "Gurdwara langar side yard", prompt: "quiet side yard near a gurdwara langar hall exterior, soft daylight, couple standing close, respectful and empty of crowd" },
  { id: "beach-lifeguard-tower-shade", label: "Beach lifeguard-tower shade", prompt: "shade under an unused beach lifeguard tower off-season, couple close together, empty sand around, sea wind" },
  { id: "beach-fishing-boat-gap", label: "Between beached fishing boats", prompt: "narrow gap between beached fishing boats on a quiet shore, couple standing close, nets and wood screening them, no fishermen nearby" },
  { id: "pier-understructure", label: "Under the pier", prompt: "cool shaded space under a wooden pier among pillars, couple close together, waves nearby, hidden from the pier walk above" },
  { id: "cliff-stair-mid", label: "Cliff stair mid-landing", prompt: "mid-landing on steep cliff stairs to a beach, couple standing close against the rock wall, empty stairs above and below" },
  { id: "waterfall-view-deck-end", label: "Waterfall view-deck end", prompt: "far end of a tourist waterfall view deck during a quiet hour, couple close at the rail, mist in air, no tourists nearby" },
  { id: "dam-viewpoint-side", label: "Dam viewpoint side path", prompt: "side path off a dam tourist viewpoint, couple standing close, water expanse beyond, empty lookout" },
  { id: "tea-estate-row-gap", label: "Tea estate row gap", prompt: "narrow gap between tea estate rows on a hill, green walls of tea bushes, couple standing close, misty quiet, no workers nearby" },
  { id: "coffee-estate-drying-yard", label: "Coffee estate drying-yard edge", prompt: "quiet edge of a coffee estate drying yard, soft afternoon light, couple close near a shed, empty yard" },
  { id: "spice-garden-path", label: "Spice garden hidden path", prompt: "narrow spice-garden path dense with pepper vines and cardamom, couple close together, filtered green light, no tour group" },
  { id: "rubber-plantation-aisle", label: "Rubber plantation aisle", prompt: "long aisle of rubber plantation trees, dappled shade, couple standing close, empty estate path" },
  { id: "coconut-grove-center", label: "Coconut grove center", prompt: "center of a dense coconut grove off a village path, soft sand and shade, couple close together, no one in sight" },
  { id: "paddy-bund-bend", label: "Paddy field bund bend", prompt: "quiet bend on a paddy field bund path, green fields around, couple standing close, empty of farmers for the moment" },
  { id: "cane-field-edge", label: "Sugarcane field edge", prompt: "edge of a tall sugarcane field, dense stalks screening the path, couple close together, rural quiet" },
  { id: "orchard-mango-aisle", label: "Mango orchard aisle", prompt: "shaded aisle in a mango orchard, soft leaf light, couple standing close, empty of pickers" },
  { id: "vineyard-end-row", label: "Vineyard end row", prompt: "end row of a vineyard on a tourist estate, couple close between vines, soft sun, no visitors nearby" },
  { id: "car-backseat-parked", label: "Parked car back seat", prompt: "back seat of a parked car in a quiet lot, windows lightly tinted, couple sitting close inside, empty surroundings" },
  { id: "car-front-seat-parked", label: "Parked car front seats", prompt: "front seats of a parked car at a quiet viewpoint, couple leaning close across the console, empty lot outside" },
  { id: "suv-trunk-open-park", label: "SUV open-trunk park sit", prompt: "open rear of an SUV parked at a quiet park edge, couple sitting close on the open trunk ledge, leafy privacy, no cars beside them" },
  { id: "bike-under-flyover", label: "Bike stop under flyover", prompt: "scooter stopped in the shade under a flyover, couple close on and beside the bike, empty service lane" },
  { id: "auto-idle-side-lane", label: "Auto idling in side lane", prompt: "auto rickshaw idling in a quiet side lane, couple close inside the cabin, curtain half-drawn, no traffic" },
  { id: "taxi-night-backseat", label: "Night taxi back seat", prompt: "back seat of a night taxi in slow traffic, city lights blurred, couple sitting pressed close, driver ahead not watching" },
  { id: "bus-last-row", label: "Bus last-row seats", prompt: "last row of a half-empty city bus at night, couple sitting close together, aisle quiet, soft interior light" },
  { id: "metro-end-car", label: "Metro end-car corner", prompt: "corner of a nearly empty metro end car, couple standing close holding the rail, tunnel windows dark, no riders nearby" },
  { id: "ferry-upper-deck-rail", label: "Ferry upper-deck rail", prompt: "quiet upper-deck rail of a ferry, wind and water, couple standing close, empty of other passengers on that side" },
  { id: "houseboat-side-deck", label: "Houseboat side deck", prompt: "narrow side deck of a Kerala houseboat at dusk, couple close at the rail, still backwaters, crew elsewhere" },
  { id: "airport-prayer-room-side", label: "Airport quiet corridor", prompt: "quiet airport corridor away from gates, soft fluorescent light, couple standing close near a blank wall, no passengers walking past" },
  { id: "airport-smoking-zone-empty", label: "Airport empty smoking zone", prompt: "nearly empty airport outdoor smoking zone at night, couple standing close at the glass rail, planes distant" },
  { id: "railway-retiring-corridor", label: "Railway retiring-room corridor", prompt: "quiet corridor outside railway retiring rooms, soft lamp light, couple standing close, empty hallway" },
  { id: "platform-end-beyond-board", label: "Platform far end", prompt: "far end of a railway platform beyond the crowd boards, couple standing close, empty tracks edge, soft station light" },
  { id: "goods-yard-fence", label: "Goods-yard fence gap", prompt: "quiet gap along a goods-yard fence at dusk, couple standing close, industrial quiet, no workers nearby" },
  { id: "warehouse-loading-bay", label: "Warehouse loading bay after hours", prompt: "warehouse loading bay after hours, soft security light, couple standing close by stacked crates, empty bay" },
  { id: "factory-canteen-after", label: "Factory canteen after shift", prompt: "empty factory canteen after shift, metal tables, soft leftover light, couple sitting close, no staff" },
  { id: "hospital-stair-quiet", label: "Hospital quiet stair", prompt: "quiet hospital stairwell between wards, soft clinical light, couple standing close on a landing, empty stairs (public area)" },
  { id: "clinic-parking-shade", label: "Clinic parking shade", prompt: "shaded corner of a clinic parking lot, couple standing close beside a wall, empty of patients for a moment" },
  { id: "pharmacy-back-aisle", label: "Pharmacy back aisle", prompt: "quiet back aisle of a pharmacy, soft white light, couple standing close between shelves, no customers nearby" },
  { id: "supermarket-freezer-aisle", label: "Supermarket freezer aisle end", prompt: "far end of a supermarket freezer aisle, cold soft light, couple standing close, empty of shoppers" },
  { id: "kirana-back-godown", label: "Kirana shop back godown", prompt: "small back godown of a kirana shop, stacked sacks, dim bulb, couple standing close, shop front busy elsewhere" },
  { id: "textile-shop-trial-side", label: "Textile shop trial-room side", prompt: "side corridor near textile shop trial rooms, mirror light spill, couple standing close, momentarily empty" },
  { id: "jewelry-store-side-lobby", label: "Jewelry store side lobby", prompt: "quiet side lobby of a jewelry showroom, soft warm lights, couple standing close, staff elsewhere" },
  { id: "bank-atm-vestibule", label: "ATM vestibule alone", prompt: "small ATM vestibule with glass doors, soft machine glow, couple standing close inside alone, street outside empty" },
  { id: "cyber-cafe-back-pc", label: "Cyber cafe back row", prompt: "back row of a dim cyber cafe, couple close at a corner PC desk, empty neighboring seats, soft monitor glow" },
  { id: "gaming-zone-vr-corner", label: "Gaming zone VR corner", prompt: "quiet VR corner of a mall gaming zone between sessions, couple standing close, soft neon, attendant away" },
  { id: "bowling-alley-end-lane", label: "Bowling alley end lane", prompt: "end lane of a bowling alley during a quiet hour, couple close on the approach, soft wood light, empty lanes beside" },
  { id: "billiards-hall-corner", label: "Billiards hall corner table", prompt: "corner table in a dim billiards hall, couple close over the rail, soft hanging lamp, empty hall around" },
  { id: "bar-back-booth", label: "Bar back booth", prompt: "deep back booth of a dim bar, couple sitting close, low amber light, empty neighboring booths" },
  { id: "rooftop-bar-wind-corner", label: "Rooftop bar wind corner", prompt: "windy quiet corner of a rooftop bar away from the DJ, city lights, couple standing close at the rail, no crowd on that side" },
  { id: "club-fire-exit-alcove", label: "Club fire-exit alcove", prompt: "quiet fire-exit alcove off a club corridor, soft red light, music muffled, couple standing close, door unused" },
  { id: "wedding-hall-service-side", label: "Wedding hall service side", prompt: "quiet service-side corridor of a wedding hall during the party, soft light, music distant, couple close, staff elsewhere" },
  { id: "function-lawn-behind-stage", label: "Function lawn behind stage", prompt: "behind the stage on a function lawn at night, soft fairy-light spill, couple standing close, empty of guests" },
  { id: "mehendi-tent-back", label: "Mehendi tent back flap", prompt: "back flap area of a mehendi tent, soft cushions and yellow light, couple close in a quiet pocket, celebration elsewhere" },
  { id: "fair-ferris-queue-lull", label: "Fair ferris-wheel queue lull", prompt: "ferris-wheel queue area during a lull at a night fair, couple close against a rail, colored lights, no line behind them" },
  { id: "fair-haunted-exit", label: "Fair haunted-house exit", prompt: "dark exit ramp of a fair haunted house, couple close in the dim, laughter distant, empty of other riders" },
  { id: "circus-tent-back-ropes", label: "Circus tent back ropes", prompt: "back rope area of a circus tent exterior, soft canvas shade, couple standing close, show noise inside, empty yard" },
  { id: "campground-tent-gap", label: "Campground between tents", prompt: "narrow gap between camping tents at night, lantern glow, couple close together, quiet woods, neighbors asleep" },
  { id: "trekking-shelter-hut", label: "Trekking shelter hut", prompt: "simple trekking trail shelter hut, wooden bench, misty hills, couple sitting close, empty trail" },
  { id: "cave-mouth-tourist", label: "Cave mouth tourist site", prompt: "shaded mouth of a tourist cave site before the guided path, cool stone, couple standing close, tour group elsewhere" },
  { id: "rock-shelter-overhang", label: "Rock shelter overhang", prompt: "natural rock overhang beside a hill path, dry shade, couple close against stone, empty trail" },
  { id: "hot-spring-deck-corner", label: "Hot-spring deck corner", prompt: "quiet corner of a hot-spring resort deck, steam and wood, couple close at the rail, empty of other guests" },
  { id: "spa-steam-corridor", label: "Spa steam corridor", prompt: "soft-lit spa corridor with light steam, couple standing close in robes area public hall, empty for a moment" },
  { id: "pool-pump-room-side", label: "Pool pump-room side wall", prompt: "quiet side wall near a resort pool pump room, wet tiles, soft daylight, couple standing close, pool deck empty on that side" },
  { id: "jacuzzi-cabana", label: "Private jacuzzi cabana", prompt: "private cabana beside a resort jacuzzi, curtains half-drawn, soft steam, couple close inside, no staff nearby" },
  { id: "changing-cabana-beach", label: "Beach changing cabana", prompt: "wooden beach changing cabana with door ajar soft light, couple close just inside the threshold, sand outside empty" },
  { id: "lifeguard-storage-shed", label: "Beach storage shed side", prompt: "side of a beach storage shed among stacked chairs, couple standing close in shade, empty shore stretch" },
  { id: "lighthouse-spiral-mid", label: "Lighthouse spiral mid-landing", prompt: "mid-landing of a lighthouse spiral stair (tourist open day), couple close against the curved wall, empty stairs" },
  { id: "observatory-dome-rail", label: "Observatory dome rail", prompt: "quiet rail inside an observatory dome walkway, soft instrument light, couple standing close, no tour at that moment" },
  { id: "radio-tower-fence", label: "Radio tower fence corner", prompt: "quiet corner along a radio-tower fence on a hill, wind and sky, couple standing close, empty access road" },
  { id: "construction-scaffold-after", label: "Construction scaffold after hours", prompt: "ground-level scaffold corner on a paused construction site after hours, soft dust light, couple standing close, site empty (public street side)" },
  { id: "billboard-back-frame", label: "Behind roadside billboard", prompt: "shadowed space behind a large roadside billboard frame, couple standing close, highway murmur, hidden from road" },
  { id: "drain-canal-path", label: "Canal service path", prompt: "quiet canal service path under trees, couple walking then standing close, still water, no joggers" },
  { id: "stormwater-culvert-mouth", label: "Culvert mouth dry shade", prompt: "dry shaded mouth of a large stormwater culvert off a path, couple standing close, cool concrete, empty" },
  { id: "grain-silo-base", label: "Grain silo base shade", prompt: "shade at the base of a rural grain silo, couple standing close, open fields, no workers" },
  { id: "temple-car-parking-neem", label: "Temple car-park under neem", prompt: "temple car park under a dense neem tree at off-hour, couple standing close by a car, empty lot (exterior only)" },
  { id: "school-ground-after-hours", label: "Campus ground after hours", prompt: "quiet college campus ground after hours, soft dusk, couple standing close near a closed pavilion, no students" },
  { id: "hostel-terrace-corner", label: "Hostel terrace corner", prompt: "corner of a hostel terrace at night, water tanks soft silhouette, couple close together, empty terrace" },
  { id: "pg-corridor-end", label: "PG corridor dead-end", prompt: "dead-end of a paying-guest corridor, soft tube light, couple standing close, doors closed, empty hall" },
  { id: "serviced-apt-lobby-nook", label: "Serviced apartment lobby nook", prompt: "quiet nook in a serviced-apartment lobby, soft sofa and plant screen, couple sitting close, empty lobby" },
  { id: "co-working-phone-booth", label: "Co-working phone booth", prompt: "small co-working phone booth with frosted glass, soft LED, couple standing close inside alone, office quiet" },
  { id: "print-shop-back", label: "Print shop back counter", prompt: "back counter area of a quiet print shop, machine hum, couple standing close, front empty of customers" },
  { id: "photo-studio-backdrop", label: "Photo studio backdrop corner", prompt: "photo studio corner beside rolled backdrops, soft continuous light, couple standing close between sessions, empty studio" },
  { id: "florist-cold-room-side", label: "Florist cold-room side", prompt: "cool side room of a florist shop among flower buckets, soft scent and light, couple standing close, shop front quiet" },
  { id: "bakery-dawn-back", label: "Bakery dawn back door", prompt: "bakery back door at dawn, warm oven spill light, couple standing close in the alley, street still empty" },
  { id: "meat-market-closed-lane", label: "Closed market lane", prompt: "market lane after shutters down at night, soft streetlamp, couple walking then standing close, empty stalls" },
  { id: "fish-harbour-dusk", label: "Fish harbour dusk quiet", prompt: "quiet stretch of fish harbour at dusk after boats docked, couple standing close by crates, gulls distant, few people" },
  { id: "dry-dock-stair", label: "Dry-dock stair shadow", prompt: "shadowed stair beside a dry dock, industrial quiet, couple standing close, empty yard" },
  { id: "container-yard-gap", label: "Container yard gap", prompt: "narrow gap between shipping containers in a quiet yard corner, couple standing close, metal shade, no workers" },

];

export function getPlaceById(id: string): PlaceItem | undefined {
  return PLACES.find((p) => p.id === id);
}

export function randomPlace(preferIds?: string[]): PlaceItem {
  if (preferIds?.length) {
    const preferred = preferIds
      .map((id) => getPlaceById(id))
      .filter((p): p is PlaceItem => Boolean(p));
    if (preferred.length) {
      return preferred[Math.floor(Math.random() * preferred.length)]!;
    }
  }
  return PLACES[Math.floor(Math.random() * PLACES.length)]!;
}

export type PlaceTier = 1 | 2 | 3 | 4 | 5;

const T5 = /(bedroom|hotel|boat-house|storeroom|bathroom|jacuzzi|cabana|spa-|serviced-apt|co-working|pg-corridor|hostel-terrace|shower)/;
const T4 = /(corridor|stairwell|stair-landing|elevator|alcove|underpass|retiring|cyber-cafe|phone-booth|photo-studio|godown|back-door|loading-bay|canteen|warehouse)/;
const T3 = /(hedge|gazebo|park-lake|night-lamp|culvert|drain|grove|cane-field|orchard|plantation|tea-estate|spice|vineyard|rubber|paddy|jetty|pier|rock|cave|shelter|pullout|viewpoint|terrace|balcony|rooftop|car-|bike-|auto-|taxi|suv-)/;
const T2 = /(park|beach|garden|temple|church|mosque|gurdwara|zoo|botanical|aquarium|museum|gallery|monument|fort|palace|lighthouse|waterfall|dam|hills|backwaters|pond|rainforest|riverside|houseboat|ferry)/;

/** How private the place is. 1 = open public, 5 = fully private. */
export function tierOf(p: PlaceItem): PlaceTier {
  const hay = p.id;
  if (T5.test(hay)) return 5;
  if (T4.test(hay)) return 4;
  if (T3.test(hay)) return 3;
  if (T2.test(hay)) return 2;
  return 1;
}

/** Preferred vantages for a place family. Biases the pool, never forces it. */
export function vantageBias(p: PlaceItem): string[] {
  const id = p.id;
  if (/(hotel|corridor|retiring|pg-corridor|stairwell|stair-landing|underpass|alcove)/.test(id))
    return ["keyhole", "door-crack", "mirror-edge", "curtain-gap"];
  if (/(balcony|rooftop|terrace)/.test(id))
    return ["balcony-rail", "washing-line", "window-glass"];
  if (/(car-|taxi|auto-|bike-|suv|bus|metro|train|ferry)/.test(id))
    return ["car-seat-gap", "seat-backs", "window-glass"];
  if (/(theater|theatre|cinema|multiplex|stadium|cricket)/.test(id))
    return ["seat-backs", "pillar"];
  if (/(beach|backwaters|jetty|pier|pond|riverside|waterfall|dam|boat)/.test(id))
    return ["reeds", "between-cars", "pillar", "mesh-fence"];
  if (/(park|garden|botanical|zoo|hills|trekking|orchard|plantation|grove|cane-field|paddy)/.test(id))
    return ["foliage", "mesh-fence", "pillar", "reeds"];
  if (/(bedroom|bathroom|kitchen|jacuzzi|cabana|shower|spa-|boat-house|storeroom)/.test(id))
    return ["door-crack", "mirror-edge", "slats", "curtain-gap"];
  return [];
}
