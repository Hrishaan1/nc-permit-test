// Question bank for NC Permit Test.
//
// Every question has four choices: one `correct` answer and three `wrong`
// answers. The app shuffles the choices each time, so the correct answer is
// not always in the same place.
//
// Each `why` is a one-line explanation taken from the North Carolina Driver
// Handbook. Keep new questions in the same shape and check every number
// against the handbook before you add it.
//
// Sign questions live at the bottom of this file in SIGN_QUESTIONS.

window.QUESTIONS = [
  {
    q: 'Unless otherwise posted, what is the speed limit in cities and towns on paved roads that have pavement markings?',
    correct: '35 mph',
    wrong: ['25 mph', '45 mph', '55 mph'],
    why: 'The handbook sets 35 mph as the default limit inside cities and towns unless a sign posts a different limit.'
  },
  {
    q: 'Unless otherwise posted, what is the speed limit on unpaved roads or roads with no pavement markings?',
    correct: '25 mph',
    wrong: ['20 mph', '35 mph', '45 mph'],
    why: 'The statutory limit is 25 mph on any roadway that is unpaved or has no pavement markings.'
  },
  {
    q: 'Unless otherwise posted, what is the maximum speed limit outside cities and towns?',
    correct: '55 mph',
    wrong: ['45 mph', '60 mph', '70 mph'],
    why: 'The handbook lists 55 mph as the top speed outside cities and towns when no sign says otherwise.'
  },
  {
    q: 'What is the maximum speed limit on North Carolina interstates?',
    correct: '70 mph',
    wrong: ['55 mph', '65 mph', '75 mph'],
    why: 'The handbook maximum speed table gives 70 mph for interstates.'
  },
  {
    q: 'What is the maximum speed limit for a school bus?',
    correct: '45 mph',
    wrong: ['35 mph', '55 mph', '65 mph'],
    why: 'The handbook states that the maximum speed limit for a school bus is 45 mph.'
  },
  {
    q: 'What is the maximum speed limit for a school activity bus?',
    correct: '55 mph',
    wrong: ['45 mph', '50 mph', '65 mph'],
    why: 'The maximum speed table lists 55 mph for school activity buses.'
  },
  {
    q: 'In many school zones, what happens to the speed limit during certain school hours?',
    correct: 'The speed limit is reduced',
    wrong: ['The speed limit is raised', 'The speed limit stays the same', 'The speed limit no longer applies'],
    why: 'The handbook says that in many school zones the speed limit is reduced during certain school hours.'
  },
  {
    q: 'What does the "two-second rule" tell you to do?',
    correct: 'Leave at least two seconds between your vehicle and the vehicle ahead',
    wrong: ['Stop for two seconds at every stop sign', 'Wait two seconds before you signal a turn', 'Drive two seconds behind the speed limit sign'],
    why: 'The two-second rule means two seconds pass between the car ahead reaching a point and your car reaching that point.'
  },
  {
    q: 'In ideal conditions at 55 mph, about how many feet does a vehicle need to stop completely?',
    correct: 'About 211 feet',
    wrong: ['About 100 feet', 'About 300 feet', 'About 55 feet'],
    why: 'Even in ideal conditions, a vehicle traveling 55 mph needs about 211 feet to stop.'
  },
  {
    q: 'Why is driving well below the posted speed limit dangerous?',
    correct: 'Vehicles moving much slower than normal traffic are more likely to cause a crash',
    wrong: ['It uses more fuel than normal driving', 'It is illegal on every road', 'It makes your headlights harder to see'],
    why: 'Studies show a vehicle moving considerably below the posted limit is much more likely to cause or be in a crash.'
  },
  {
    q: 'Two vehicles reach an intersection without signs or signals at the same time. Who has the right of way?',
    correct: 'The vehicle on the right',
    wrong: ['The vehicle on the left', 'The larger vehicle', 'The vehicle going straight'],
    why: 'When two or more vehicles reach an intersection at the same time, the vehicle to the right has the right of way.'
  },
  {
    q: 'You want to turn left at an intersection as an oncoming vehicle goes straight. Who must wait?',
    correct: 'You, the driver turning left',
    wrong: ['The oncoming driver', 'Whichever vehicle is larger', 'Whichever driver honks first'],
    why: 'The driver who wants to turn left must signal and wait until the turn can be made safely.'
  },
  {
    q: 'If you are already inside an intersection, who has the right of way?',
    correct: 'You do, ahead of vehicles that have not entered',
    wrong: ['Any vehicle on your right', 'Vehicles that arrive first at the next light', 'Nobody, because you should never enter'],
    why: 'The vehicle already in the intersection has the right of way ahead of any vehicle that has not entered it.'
  },
  {
    q: 'What must you do when you approach an intersection where you have the right of way?',
    correct: 'Slow down',
    wrong: ['Speed up to clear it quickly', 'Sound the horn', 'Stop completely every time'],
    why: 'The law requires you to slow down at an intersection even when you have the right of way.'
  },
  {
    q: 'When you exit a private driveway, whom must you yield to?',
    correct: 'All other vehicles and pedestrians',
    wrong: ['Only vehicles on your right', 'Only pedestrians', 'Nobody, if you signal'],
    why: 'When leaving a private driveway, stop and yield to all other vehicles and pedestrians.'
  },
  {
    q: 'On a four-lane highway divided by a median more than 30 feet wide, how is each crossing treated?',
    correct: 'Each crossing is a separate intersection',
    wrong: ['The whole highway is one intersection', 'The crossings are not intersections', 'Only the left crossing is an intersection'],
    why: 'On four-lane highways separated by a median of more than 30 feet, each crossing is a separate intersection.'
  },
  {
    q: 'You come to a stop sign at a through street. What must you do?',
    correct: 'Stop completely and yield to traffic on the through street',
    wrong: ['Slow down and go if it looks clear', 'Stop only if a car is coming', 'Yield only to the vehicle on your right'],
    why: 'At a stop sign you must come to a complete stop and yield to traffic on the through street.'
  },
  {
    q: 'Which way does traffic move in a roundabout?',
    correct: 'Counterclockwise',
    wrong: ['Clockwise', 'Either way, depending on the lane', 'In the direction of the arrows painted in each lane'],
    why: 'All vehicles in a roundabout travel to the right, counterclockwise, until they reach their street.'
  },
  {
    q: 'As you enter a roundabout, whom must you yield to?',
    correct: 'Vehicles and bicyclists already in the roundabout',
    wrong: ['Only vehicles on your left', 'Nobody, because entering traffic goes first', 'Only trucks and buses'],
    why: 'Drivers must yield to any vehicles or bicyclists already in the roundabout.'
  },
  {
    q: 'About how fast do vehicles travel in a modern roundabout?',
    correct: '15 to 20 mph',
    wrong: ['5 to 10 mph', '25 to 30 mph', '35 to 40 mph'],
    why: 'A modern roundabout is smaller and requires travel at lower speeds of 15 to 20 mph.'
  },
  {
    q: 'In a single-lane roundabout, how do you make a U-turn?',
    correct: 'Go the full way around the circle',
    wrong: ['Turn left before you enter', 'Use the outer lane and turn right', 'Stop and reverse inside the circle'],
    why: 'Going all the way around the roundabout makes a U-turn.'
  },
  {
    q: 'What should you not do while inside a roundabout?',
    correct: 'Change lanes',
    wrong: ['Signal when you exit', 'Yield to pedestrians at the crosswalk', 'Drive slowly'],
    why: 'Choose your lane before you enter and do not change lanes while you are in the roundabout.'
  },
  {
    q: 'An emergency vehicle with lights and sirens approaches a roundabout. What should you do?',
    correct: 'Keep out of the roundabout, or exit first and then pull over',
    wrong: ['Stop inside the circle', 'Drive faster to clear the circle', 'Stay in the inside lane and keep going'],
    why: 'Never enter a roundabout while an emergency vehicle passes through it; if you are inside, exit first and pull over.'
  },
  {
    q: 'What does a steady red circular signal mean?',
    correct: 'Stop and wait for a green signal',
    wrong: ['Slow down and go if the way is clear', 'Stop only if pedestrians are present', 'Yield and then go without stopping'],
    why: 'A steady red circular signal means STOP; you may turn right only after a complete stop when no sign forbids it.'
  },
  {
    q: 'When may you turn right at a steady red light?',
    correct: 'After a complete stop, if no sign says "No turn on red", and after yielding',
    wrong: ['At any time, because right turns are always allowed', 'Only when a police officer waves you through', 'Never, in any circumstance'],
    why: 'Unless a sign says NO TURN ON RED, you may turn right after a complete stop, but you must yield to traffic and pedestrians.'
  },
  {
    q: 'What does a steady yellow circular signal mean?',
    correct: 'Caution, the light is about to turn red — stop if you can do so safely',
    wrong: ['Speed up to beat the red', 'Go, because yellow means the same as green', 'Stop completely in every case'],
    why: 'Stop for yellow unless you are too close to stop safely; never speed up to beat the red.'
  },
  {
    q: 'What does a circular green signal allow?',
    correct: 'Proceed cautiously straight or turn, yielding to oncoming traffic and pedestrians when turning',
    wrong: ['Go without looking, because you have the right of way', 'Turn only, never go straight', 'Proceed only after a complete stop'],
    why: 'A green circle permits cautious movement, but turning vehicles must yield to oncoming traffic and pedestrians.'
  },
  {
    q: 'What does a flashing red signal mean?',
    correct: 'The same as a stop sign',
    wrong: ['The same as a green light', 'Slow down and go with caution', 'The signal is broken, so ignore it'],
    why: 'A flashing red signal means stop and do not go until you can enter the intersection without interfering with traffic.'
  },
  {
    q: 'What does a flashing yellow signal mean?',
    correct: 'Slow down and proceed with caution',
    wrong: ['Stop completely', 'The same as a stop sign', 'Turn only'],
    why: 'A flashing yellow signal has the same meaning as a warning sign: slow down and go with care.'
  },
  {
    q: 'A traffic light has failed because of a power outage. How should you treat the intersection?',
    correct: 'As if every approach has a stop sign',
    wrong: ['As if you have a green light', 'As if the road is closed', 'As a yield sign for your lane only'],
    why: 'Treat a dead traffic light as an all-way stop, unless an officer is directing traffic or another device works.'
  },
  {
    q: 'What does a solid green arrow mean?',
    correct: 'You may make the turn, and it is protected from oncoming traffic',
    wrong: ['You may turn only after yielding to oncoming traffic', 'You must stop before turning', 'The arrow is only a suggestion'],
    why: 'A green arrow gives a protected movement; turning traffic should not need to yield to oncoming traffic.'
  },
  {
    q: 'What does a solid red arrow mean?',
    correct: 'Stop; no turn is allowed',
    wrong: ['Turn after a complete stop', 'Turn if the way is clear', 'The same as a flashing red light'],
    why: 'A red arrow means turning traffic must stop and may not turn.'
  },
  {
    q: 'What does a solid yellow arrow mean?',
    correct: 'The protected green arrow is about to end, so prepare to stop',
    wrong: ['The turn is now protected for longer', 'You may turn without yielding', 'The signal is out of order'],
    why: 'A yellow arrow warns that the protected green arrow is about to change to another signal.'
  },
  {
    q: 'What does a flashing yellow arrow mean?',
    correct: 'You may turn, but you must first yield to oncoming traffic and pedestrians',
    wrong: ['Turns are not allowed', 'You have a protected turn', 'Stop and wait for a green arrow'],
    why: 'A flashing yellow arrow permits the turn only after yielding to oncoming traffic and pedestrians.'
  },
  {
    q: 'A hybrid beacon at a mid-block crosswalk shows steady red. What should you do?',
    correct: 'Stop and stay stopped',
    wrong: ['Slow down and drive through', 'Go, because the beacon is only a warning', 'Stop only if a pedestrian is visible'],
    why: 'Steady red on a hybrid beacon means stop while pedestrians cross or emergency vehicles leave.'
  },
  {
    q: 'A ramp meter shows a circular red light. What must you do?',
    correct: 'Stop and wait for green before merging onto the freeway',
    wrong: ['Merge slowly without stopping', 'Treat it as a warning only', 'Back up and use another ramp'],
    why: 'A red ramp meter requires vehicles facing it to stop; a green display allows them to merge.'
  },
  {
    q: 'A ramp meter is dark and shows no red or green. What should you do?',
    correct: 'Proceed and merge as normal conditions allow',
    wrong: ['Stop and wait for a green light', 'Turn around and leave the ramp', 'Sound your horn and wait'],
    why: 'When a ramp meter display is dark, you may proceed without stopping and merge as normal.'
  },
  {
    q: 'Where must you stop for a stop sign or traffic light?',
    correct: 'At the marked stop line, or before entering the intersection if there is no line',
    wrong: ['Ten feet before the sign', 'In the crosswalk', 'Wherever you can see the light'],
    why: 'Stop at the marked stop line; with no line or crosswalk, stop before entering where you have a view of the street.'
  },
  {
    q: 'A school bus stops with flashing red lights on a two-lane road. Which traffic must stop?',
    correct: 'Traffic in both directions',
    wrong: ['Only traffic behind the bus', 'Only traffic in the same lane as the bus', 'Only traffic in front of the bus'],
    why: 'On a two-lane roadway, all traffic from both directions must stop for a school bus with its red lights on.'
  },
  {
    q: 'A school bus stops on a divided highway of four lanes or more with a median separation. Which traffic must stop?',
    correct: 'Only traffic following the bus',
    wrong: ['Traffic in both directions', 'Only traffic in the left lane', 'Nobody, because the road is divided'],
    why: 'On a divided highway of four lanes or more with a median, only traffic following the bus must stop.'
  },
  {
    q: 'A school bus stops on a four-lane road with no median separation. Which traffic must stop?',
    correct: 'Traffic in both directions',
    wrong: ['Only the traffic behind the bus', 'Only traffic going the same way as the bus', 'Only traffic in the two nearest lanes'],
    why: 'Without a median separation, all traffic from both directions must stop for the school bus.'
  },
  {
    q: 'A school bus stops on a roadway of four lanes or more that has a center turning lane. Which traffic must stop?',
    correct: 'Only traffic following the bus',
    wrong: ['Traffic in both directions', 'Only traffic in the center lane', 'Only traffic that can see the bus doors'],
    why: 'On a roadway of four lanes or more with a center turning lane, only traffic following the bus must stop.'
  },
  {
    q: 'A school bus stops on a two-lane road with a center turning lane. Which traffic must stop?',
    correct: 'Traffic in both directions',
    wrong: ['Only traffic following the bus', 'Only traffic in the turning lane', 'Only traffic within 100 feet'],
    why: 'A two-lane roadway with a center turning lane still requires traffic from both directions to stop.'
  },
  {
    q: 'When may you pass a stopped school bus with its red lights flashing?',
    correct: 'Only after the stop signal is withdrawn, the red lights stop flashing and the bus starts to move',
    wrong: ['As soon as the last child steps off the bus', 'When no children are in sight', 'After you sound your horn'],
    why: 'You must stay stopped until the mechanical stop signal is withdrawn, the red lights are off and the bus moves.'
  },
  {
    q: 'How many driver license points do you get for passing a stopped school bus?',
    correct: '5 points',
    wrong: ['2 points', '3 points', '8 points'],
    why: 'Passing a stopped school bus carries 5 driver license points, one of the highest point values.'
  },
  {
    q: 'An emergency vehicle with lights and siren approaches from behind. What should you do?',
    correct: 'Pull to the right curb or edge of the road and stop completely',
    wrong: ['Speed up to stay ahead of it', 'Stop where you are, in your lane', 'Move to the left lane and keep driving'],
    why: 'Drive to the right-hand curb or edge of the road, stop completely and stay stopped until it passes.'
  },
  {
    q: 'How close may you park to an emergency vehicle that has stopped to help at a crash?',
    correct: 'No closer than 100 feet',
    wrong: ['No closer than 15 feet', 'No closer than 25 feet', 'No closer than 50 feet'],
    why: 'Do not park within 100 feet of an emergency vehicle that has stopped to investigate a crash or give help.'
  },
  {
    q: 'On a highway with at least two lanes in your direction, what must you do when passing a stopped emergency vehicle with its lights on?',
    correct: 'Move into a lane that is not the lane nearest the stopped vehicle',
    wrong: ['Stop until an officer waves you on', 'Stay in your lane and speed up', 'Sound your horn and continue'],
    why: 'The move-over law requires you to leave the lane nearest a stopped emergency vehicle when another lane is open.'
  },
  {
    q: 'On a road with only one lane in your direction, what must you do when passing a stopped emergency vehicle with its lights on?',
    correct: 'Slow down and drive at a reduced, safe speed until you are past it',
    wrong: ['Stop and wait for traffic to clear', 'Drive in the shoulder to pass', 'Keep your speed and stay in the lane'],
    why: 'With no other lane to move into, you must slow to a reduced, safe speed until you are completely past.'
  },
  {
    q: 'What should you never drive over at a fire scene?',
    correct: 'A fire hose',
    wrong: ['A painted crosswalk', 'A traffic cone', 'A manhole cover'],
    why: 'Never drive a motor vehicle over a fire hose; it can cut off water to firefighters.'
  },
  {
    q: 'How close may you drive or park to fire trucks responding to a fire alarm inside city limits?',
    correct: 'No closer than one block',
    wrong: ['No closer than 25 feet', 'No closer than 100 feet', 'No closer than one mile'],
    why: 'Do not drive or park closer than one block from fire trucks responding to a fire alarm in city limits.'
  },
  {
    q: 'Inside city limits, how close may you park to a fire or a fire truck?',
    correct: 'No closer than one block',
    wrong: ['No closer than 15 feet', 'No closer than 100 feet', 'No closer than 200 feet'],
    why: 'Parking is not allowed within one block of a fire or fire truck in city limits, or within 400 feet outside the city.'
  },
  {
    q: 'A traffic officer is directing traffic by hand at an intersection. Whom do you obey?',
    correct: 'The officer, even if the signal says something different',
    wrong: ['The traffic light', 'The vehicle in front of you', 'The painted stop line'],
    why: 'Obey an officer directing traffic instead of the normal signals or signs.'
  },
  {
    q: 'When you pass another vehicle, how much space must you leave between your vehicle and the one you pass?',
    correct: 'At least two feet to the left',
    wrong: ['At least six inches to the left', 'At least ten feet to the left', 'No set distance, as long as you do not touch'],
    why: 'The law requires the passing driver to pass at least two feet to the left of the vehicle being passed.'
  },
  {
    q: 'On a curve or hill, when is passing illegal?',
    correct: 'When you cannot see at least 500 feet ahead',
    wrong: ['When you cannot see at least 100 feet ahead', 'When you cannot see at least 50 feet ahead', 'Only when a sign says "No passing"'],
    why: 'Passing is unsafe and usually illegal on any curve or hill where you cannot see at least 500 feet ahead.'
  },
  {
    q: 'What does a double solid yellow center line mean?',
    correct: 'You cannot cross it to pass in either direction',
    wrong: ['You may pass when the road is clear', 'You may pass only on the left', 'You may cross it to make a U-turn'],
    why: 'When continuous double solid yellow lines are the center lines, you cannot cross them to pass in either direction.'
  },
  {
    q: 'A solid yellow line is in your lane. What does it mean?',
    correct: 'Passing is not allowed in your direction',
    wrong: ['Passing is allowed with care', 'The road is one-way', 'You must drive in the left lane'],
    why: 'Passing is unsafe and usually illegal wherever there is a solid yellow line in your lane.'
  },
  {
    q: 'What does a broken yellow center line mean on a two-lane road?',
    correct: 'Passing with care is allowed when the broken line is in your lane',
    wrong: ['Passing is never allowed', 'The road is a one-way street', 'You must stay in the left lane'],
    why: 'A skipped yellow center line means passing with care is permitted when the broken line is in your lane.'
  },
  {
    q: 'In which case is passing on the right allowed?',
    correct: 'On a highway with at least two lanes traveling in each direction',
    wrong: ['When the vehicle ahead is going the speed limit', 'On any two-lane road', 'At a railroad crossing'],
    why: 'Passing on the right is allowed on roads with two or more lanes each way, on one-way streets, and past left-turn lanes.'
  },
  {
    q: 'Why is passing on the right usually against the law?',
    correct: 'It puts your vehicle on the blind side of the vehicle you are passing',
    wrong: ['It is slower than passing on the left', 'It uses more fuel', 'It is only allowed for trucks'],
    why: 'Passing on the right places you in the blind spot, where the other driver may turn right or pull over.'
  },
  {
    q: 'On a three-lane highway, where may you pass?',
    correct: 'In the center lane, and only where it is marked for passing in your direction',
    wrong: ['In the left lane at any time', 'In the right lane at any time', 'In any lane if the road is clear'],
    why: 'On three-lane highways you must not pass except in the center lane, and only where it is marked for your direction.'
  },
  {
    q: 'Another driver is passing you and sounds the horn. What must you do?',
    correct: 'Move to the right edge of the road and do not increase your speed',
    wrong: ['Speed up to keep your place', 'Move to the left side of the lane', 'Stop in your lane'],
    why: 'When you are being passed, move to the right edge of the road and never increase your speed.'
  },
  {
    q: 'Where is passing always unsafe and usually illegal?',
    correct: 'At railroad crossings and at intersections in cities and towns',
    wrong: ['On any interstate highway', 'In the right lane of a four-lane road', 'On a road with a broken yellow line'],
    why: 'Passing is always unsafe and usually illegal at intersections in cities and towns and at railroad crossings.'
  },
  {
    q: 'A vehicle has stopped at a crosswalk to let people cross. What may you do?',
    correct: 'Do not pass the stopped vehicle',
    wrong: ['Pass on the left if the way is clear', 'Pass on the right through the crosswalk', 'Sound your horn and drive around it'],
    why: 'Passing is unsafe and usually illegal at intersections or crosswalks where a vehicle has stopped for people crossing.'
  },
  {
    q: 'What do yellow pavement lines separate?',
    correct: 'Travel lanes moving in opposite directions',
    wrong: ['Lanes moving in the same direction', 'A travel lane from a parking lane', 'A bike lane from a sidewalk'],
    why: 'Yellow lines separate lanes moving in opposite directions; white lines separate lanes moving the same way.'
  },
  {
    q: 'What is a single solid white line used for?',
    correct: 'The right edge of the road and lanes moving in the same direction',
    wrong: ['The left edge of a divided highway', 'A no-passing zone in both directions', 'The center of a two-way road'],
    why: 'Single solid white lines mark the right edge and guide traffic moving in the same direction.'
  },
  {
    q: 'On a divided highway, the left edge line should be yellow. What does a white line on your left mean?',
    correct: 'You are traveling in the wrong direction',
    wrong: ['You are in a passing lane', 'The road is about to end', 'You are entering a work zone'],
    why: 'Single solid yellow lines mark the left edge of a divided highway; if the reverse is true, you are going the wrong way.'
  },
  {
    q: 'What may you use a two-way left-turn lane for?',
    correct: 'Left turns in both directions only',
    wrong: ['Passing slower traffic', 'Merging into traffic', 'Parking for a short time'],
    why: 'The two-way left-turn lane must not be used for passing another vehicle or for merging into traffic.'
  },
  {
    q: 'What do red pavement markers mean?',
    correct: 'You are going the wrong way',
    wrong: ['A fire hydrant is nearby', 'A school zone begins', 'The lane is closed'],
    why: 'Red reflective pavement markers indicate wrong-way movements for motorists.'
  },
  {
    q: 'What do blue reflective pavement markers mark?',
    correct: 'The location of nearby fire hydrants or water supplies',
    wrong: ['A bike lane', 'A bus stop', 'Parking for disabled drivers'],
    why: 'In some areas blue reflective pavement markers show where fire hydrants or water supplies are.'
  },
  {
    q: 'How far must you park from a fire hydrant?',
    correct: 'At least 15 feet',
    wrong: ['At least 5 feet', 'At least 25 feet', 'At least 50 feet'],
    why: 'Do not park within 15 feet of a fire hydrant or the entrance to a fire station.'
  },
  {
    q: 'With a curb, how far must you park from the curb line of an intersecting street?',
    correct: 'At least 25 feet',
    wrong: ['At least 10 feet', 'At least 15 feet', 'At least 40 feet'],
    why: 'Do not park within 25 feet of the curb line of an intersecting street.'
  },
  {
    q: 'Where there is no curb, how far must you park from the intersecting right-of-way lines?',
    correct: 'At least 15 feet',
    wrong: ['At least 5 feet', 'At least 25 feet', 'At least 30 feet'],
    why: 'With no curb, do not park within 15 feet of the intersecting right-of-way lines.'
  },
  {
    q: 'Where may you never park?',
    correct: 'On a crosswalk, sidewalk or bridge',
    wrong: ['In a marked parking space', 'On the right side of a two-way street', 'In a parking lot'],
    why: 'The handbook lists crosswalks, sidewalks and bridges as places where you must not park.'
  },
  {
    q: 'You park on the shoulder of a highway. How far away must approaching drivers be able to see your vehicle from both directions?',
    correct: 'At least 200 feet',
    wrong: ['At least 50 feet', 'At least 100 feet', 'At least 400 feet'],
    why: 'Shoulder parking is against the law unless the vehicle can be seen for at least 200 feet from both directions.'
  },
  {
    q: 'On which side of the road must you park?',
    correct: 'The right side, except on one-way streets',
    wrong: ['The left side, always', 'Whichever side has room', 'The side nearest the nearest driveway'],
    why: 'Always park on the right side of the road, except on one-way streets.'
  },
  {
    q: 'What is double parking?',
    correct: 'Parking on the roadway side of another parked vehicle',
    wrong: ['Parking in two spaces at once', 'Parking on both sides of a one-way street', 'Parking in a fire lane for a short time'],
    why: 'Double parking means parking on the roadway side of another vehicle, and it is against the law.'
  },
  {
    q: 'Where is parking never allowed on an interstate?',
    correct: 'Anywhere in the right of way, except in designated areas or emergencies',
    wrong: ['Only on the left shoulder', 'Only within 100 feet of an exit', 'Only on bridges'],
    why: 'Do not park anywhere in the right of way of an interstate except in designated parking areas or emergencies.'
  },
  {
    q: 'When may you park in a space marked for disabled use?',
    correct: 'Only if your vehicle displays a handicap plate or a disability parking placard',
    wrong: ['For less than five minutes', 'When the lot is almost empty', 'If another driver stays in the car'],
    why: 'Disabled spaces are only for vehicles showing a handicap license plate or a disability parking placard.'
  },
  {
    q: 'At a railroad crossing with a signal, where must you stop?',
    correct: 'Within 50 feet of the nearest rail, but not less than 15 feet from it',
    wrong: ['At least 100 feet from the nearest rail', 'Right on the tracks so you can see clearly', 'Between 5 and 10 feet from the nearest rail'],
    why: 'The law requires a stop within 50 feet, but not less than 15 feet, from the nearest rail.'
  },
  {
    q: 'A railroad crossing has only a crossbuck and no lights or gates. What must you do?',
    correct: 'Yield to any train',
    wrong: ['Cross without looking, since there are no lights', 'Stop only during daylight', 'Sound your horn and keep your speed'],
    why: 'You must always yield to a train, even when the crossing has only a crossbuck and no lights or gates.'
  },
  {
    q: 'A smaller sign below a crossbuck shows more than one track. What does this warn you about?',
    correct: 'A second train may come from the other direction',
    wrong: ['The crossing is out of service', 'The tracks are for slow trains only', 'You must stop for exactly two minutes'],
    why: 'A sign below the crossbuck shows the number of tracks; after one train passes, another may still come.'
  },
  {
    q: 'Who has the right of way over police cars, fire engines and ambulances at a railroad crossing?',
    correct: 'The train',
    wrong: ['The ambulance', 'The fire engine', 'Whichever vehicle has its lights on'],
    why: 'Trains have the right of way over all highway traffic, including police, fire and ambulance vehicles.'
  },
  {
    q: 'About how far does a train traveling 55 mph need to stop?',
    correct: 'More than a mile',
    wrong: ['About 200 feet', 'About a quarter of a mile', 'About half a mile'],
    why: 'A train traveling 55 mph takes more than a mile to come to a stop.'
  },
  {
    q: 'Your vehicle stalls on the tracks and a train is coming. What should you do?',
    correct: 'Get out immediately and move away from the tracks',
    wrong: ['Stay inside and call 911', 'Try to push the vehicle off the tracks', 'Flash your headlights at the train'],
    why: 'If your vehicle stalls on or near the tracks, get out immediately and move away from the tracks.'
  },
  {
    q: 'The crossing gates are down. What may you do?',
    correct: 'Wait; never drive through, around or under a lowered gate',
    wrong: ['Drive around the gate if no train is visible', 'Lift the gate by hand', 'Follow the car ahead through the gate'],
    why: 'It is illegal and dangerous to drive through, around or under a crossing gate while it is closed.'
  },
  {
    q: 'Your warning lights start flashing while you are already crossing the tracks. What should you do?',
    correct: 'Keep moving; do not stop and do not back up',
    wrong: ['Stop where you are and wait', 'Back up off the tracks', 'Stop and put the vehicle in park'],
    why: 'If the lights begin flashing while you are crossing, keep moving; do not stop and do not back up.'
  },
  {
    q: 'A train has just passed. When may you cross the tracks?',
    correct: 'After the red lights stop flashing, because another train may come',
    wrong: ['As soon as the train is out of sight', 'When the car ahead of you crosses', 'Immediately after the last car passes'],
    why: 'Wait until the red lights stop flashing; a second train may be coming from the other direction.'
  },
  {
    q: 'When does North Carolina law require you to use your headlights?',
    correct: 'From sunset to sunrise, and when visibility is 400 feet or less',
    wrong: ['From 6 p.m. to 6 a.m. only', 'When visibility is 100 feet or less', 'Only on roads without street lights'],
    why: 'The law requires headlights from sunset to sunrise and whenever visibility is 400 feet or less.'
  },
  {
    q: 'You turn on your windshield wipers because of rain. What else must you do?',
    correct: 'Turn on your headlights',
    wrong: ['Turn on your hazard lights', 'Turn on your high beams', 'Nothing else is required'],
    why: 'All North Carolina motorists must use headlights whenever they use windshield wipers because of weather.'
  },
  {
    q: 'At night, how far should high-beam headlights let you see a person?',
    correct: '200 feet away',
    wrong: ['75 feet away', '400 feet away', '500 feet away'],
    why: 'High beams should let you see a person 200 feet away; low beams should let you see one 75 feet away.'
  },
  {
    q: 'At night, how far should low-beam headlights let you see a person?',
    correct: '75 feet away',
    wrong: ['25 feet away', '200 feet away', '300 feet away'],
    why: 'Low-beam headlights should let you see a person 75 feet away.'
  },
  {
    q: 'Which headlights should you use when driving at night in a city?',
    correct: 'Low beams',
    wrong: ['High beams', 'Parking lights only', 'No lights if the street is lit'],
    why: 'Use low-beam headlights when you drive at night in a city.'
  },
  {
    q: 'An oncoming driver does not dim their high beams. What should you do?',
    correct: 'Blink your high beams once, then keep your lights on low beam',
    wrong: ['Keep your high beams on too', 'Turn your headlights off briefly', 'Look directly at their lights'],
    why: 'Remind the driver by blinking high beams once; if they still do not dim, keep your lights on low beam.'
  },
  {
    q: 'How fast should you drive at night?',
    correct: 'Never faster than you can stop within the distance you can see ahead',
    wrong: ['At the posted limit, even if you cannot see', 'Slower than 25 mph on all roads', 'At the speed of the car ahead'],
    why: 'Never drive at a speed at which you cannot stop within the distance you can see on the road ahead.'
  },
  {
    q: 'You park along a highway at night. What should you do?',
    correct: 'Turn on your emergency flashers and turn your headlights off',
    wrong: ['Leave your high beams on to be seen', 'Leave your parking lights on and keep the engine running', 'Turn on your interior light'],
    why: 'When parking on or along a highway at night, use emergency flashers and never leave headlights on to blind others.'
  },
  {
    q: 'How should you drive in rain?',
    correct: 'Slow down and use your headlights and windshield wipers',
    wrong: ['Keep your normal speed and use high beams', 'Speed up to get through the rain faster', 'Use hazard lights and keep your normal speed'],
    why: 'Rain cuts visibility, so drive slower than usual and use your headlights and windshield wipers.'
  },
  {
    q: 'How much following distance should you allow on wet pavement?',
    correct: 'At least twice the normal following distance',
    wrong: ['The same as on dry pavement', 'Half the normal distance', 'One car length for each 10 mph'],
    why: 'Stopping distances on wet pavement can grow two to ten times, so allow at least twice the normal following distance.'
  },
  {
    q: 'When is the road most slippery during a rain shower?',
    correct: 'In the first 10 to 15 minutes, when rain mixes with oil and dirt',
    wrong: ['After several hours of steady rain', 'Only after the rain stops', 'It is equally slippery the whole time'],
    why: 'For the first 10 to 15 minutes, rain mixes with oil, dirt, dust and rubber to make a slick surface.'
  },
  {
    q: 'At what speed and water depth can hydroplaning begin?',
    correct: 'As low as 30 mph in water a little more than 1/8 inch deep',
    wrong: ['Only above 65 mph in deep water', 'As low as 10 mph in any water', 'Only in water 2 inches deep'],
    why: 'Hydroplaning can start at speeds as low as 30 mph and in water little more than 1/8 inch deep.'
  },
  {
    q: 'Your vehicle starts to hydroplane. What should you do?',
    correct: 'Take your foot off the gas and keep the steering wheel straight',
    wrong: ['Brake hard and steer toward the shoulder', 'Accelerate to push through the water', 'Turn the wheel sharply to test the tires'],
    why: 'Ease off the gas, avoid braking and keep the wheel straight until the tires grip the road again.'
  },
  {
    q: 'Why should you never use cruise control in rain?',
    correct: 'The time to turn it off could cost you control of the vehicle',
    wrong: ['It makes the engine run too fast', 'It turns off the windshield wipers', 'It uses more fuel on wet roads'],
    why: 'Never use cruise control in rain; the time it takes to turn off or tap the brake could cost you control.'
  },
  {
    q: 'How much fast-moving water can sweep a car off the road?',
    correct: 'Six inches',
    wrong: ['One inch', 'Two feet', 'Three feet'],
    why: 'Six inches of fast-moving water can sweep a car off the highway, and 12 inches can float it or turn it over.'
  },
  {
    q: 'A flooded road crosses your route. What should you do?',
    correct: 'Turn around and find another way',
    wrong: ['Drive through slowly in a low gear', 'Follow the tracks of the car ahead', 'Walk the road first, then drive'],
    why: 'Never drive through standing water; the water may be deeper than it looks and the road may be washed away.'
  },
  {
    q: 'When entering an interstate, how should you match the speed of traffic?',
    correct: 'Use the acceleration lane until your speed matches the other traffic, then merge',
    wrong: ['Stop at the end of the ramp and wait', 'Merge slowly so other drivers see you', 'Drive on the shoulder until a gap opens'],
    why: 'Use the acceleration lane to build speed to match traffic, then merge safely.'
  },
  {
    q: 'On a long interstate trip, how often does the handbook suggest stopping at a rest area?',
    correct: 'At least once every 100 miles',
    wrong: ['Once every 25 miles', 'Once every 300 miles', 'Only when you need fuel'],
    why: 'The handbook suggests stopping at rest areas frequently, preferably at least once every 100 miles.'
  },
  {
    q: 'On an interstate, which lanes should you use for passing?',
    correct: 'The left lanes; keep to the right otherwise',
    wrong: ['Any lane, as long as you signal', 'Only the right lane', 'The shoulder'],
    why: 'Keep to the right on an interstate and use the left lane or lanes for passing.'
  },
  {
    q: 'What should you never do on an interstate?',
    correct: 'Stop in the travel lane',
    wrong: ['Use the left lane to pass', 'Drive the posted speed limit', 'Take a rest area break'],
    why: 'Never stop in the travel lane of an interstate; move far off the road if you must stop.'
  },
  {
    q: 'Your vehicle breaks down on the interstate. What should you do?',
    correct: 'Move far off the road, raise the hood and tie a white cloth to the antenna or door handle',
    wrong: ['Stop in the travel lane and turn on your hazard lights', 'Stand behind the vehicle to wave traffic around', 'Leave the vehicle in the lane and walk for help'],
    why: 'Move far off the road, raise the hood and tie a white cloth on the radio aerial or left door handle.'
  },
  {
    q: 'When leaving an interstate, what should you do?',
    correct: 'Signal well in advance and enter the deceleration lane without slowing in the travel lane',
    wrong: ['Brake hard in the travel lane first', 'Signal only after you enter the exit lane', 'Cross the shoulder to reach the exit'],
    why: 'Signal early and enter the deceleration lane without slowing down, then take the exit at the posted exit speed.'
  },
  {
    q: 'Which shape is used only for stop signs?',
    correct: 'An octagon (eight sides)',
    wrong: ['A triangle', 'A diamond', 'A rectangle'],
    why: 'The eight-sided octagon with white letters on red is used for stop signs only.'
  },
  {
    q: 'What does a triangular sign with the point at the bottom mean?',
    correct: 'Yield the right of way',
    wrong: ['Stop completely', 'No passing zone', 'School crossing'],
    why: 'The red and white triangle with the point down is the yield sign; slow down and yield the right of way.'
  },
  {
    q: 'What does a yellow pennant-shaped sign on the left side of the road mean?',
    correct: 'The no-passing zone begins here',
    wrong: ['A school zone begins here', 'A railroad crossing is ahead', 'The road narrows ahead'],
    why: 'The pennant points to the beginning of the no-passing zone and emphasizes the DO NOT PASS sign.'
  },
  {
    q: 'What do yellow diamond-shaped signs usually mean?',
    correct: 'Warning or caution',
    wrong: ['Regulations you must obey', 'Services such as fuel and food', 'Route numbers'],
    why: 'Diamond-shaped signs are warning signs, normally black on yellow, telling you to drive with extra care.'
  },
  {
    q: 'What do orange diamond-shaped signs warn of?',
    correct: 'Construction or maintenance work zones',
    wrong: ['School crossings', 'Railroad crossings', 'Wildlife areas'],
    why: 'Diamond signs that are orange with black messages warn about construction or maintenance areas.'
  },
  {
    q: 'What does a five-sided (pentagon) sign warn of?',
    correct: 'A school zone or school crossing',
    wrong: ['A railroad crossing', 'A curve ahead', 'A hospital nearby'],
    why: 'The five-sided sign warns of a school zone or school crossing, so watch for children.'
  },
  {
    q: 'What does a round yellow sign with a black cross and the letters "RR" mean?',
    correct: 'A railroad crossing is ahead',
    wrong: ['The railroad tracks end here', 'A repair shop is nearby', 'Rail traffic is prohibited'],
    why: 'The round yellow sign with RR gives advance warning of a railroad crossing, so slow down.'
  },
  {
    q: 'What is the X-shaped sign at a railroad crossing called?',
    correct: 'A crossbuck',
    wrong: ['A pennant', 'A chevron', 'A stop paddle'],
    why: 'The X-shaped crossbuck is mounted at the crossing itself, with the words RAILROAD CROSSING in black on white.'
  },
  {
    q: 'What are rectangular signs that are black and white or red and white usually used for?',
    correct: 'Speed limits and other regulations',
    wrong: ['Warnings about curves', 'Directions and distances', 'Railroad crossings'],
    why: 'Rectangular black-and-white or red-and-white signs show speed limits and rules such as NO U-TURN.'
  },
  {
    q: 'What do blue and white signs show?',
    correct: 'A nearby hospital, Highway Patrol station or telephone',
    wrong: ['A work zone', 'A school zone', 'A no-passing zone'],
    why: 'Signs for a nearby hospital, Highway Patrol station or telephone are blue and white.'
  },
  {
    q: 'What do rectangular green, brown or blue guide signs give you?',
    correct: 'Directions and distances',
    wrong: ['Speed limits', 'Regulations', 'Railroad warnings'],
    why: 'Guide signs are rectangular and may be green, brown or blue; they give directions, routes and distances.'
  },
  {
    q: 'What shape is a North Carolina route marker?',
    correct: 'A diamond',
    wrong: ['A shield', 'A circle', 'An octagon'],
    why: 'North Carolina route markers are diamond shaped, while U.S. route markers are shields.'
  },
  {
    q: 'Bicyclists on a public road must follow which laws?',
    correct: 'The same traffic laws as drivers, including DWI laws',
    wrong: ['Only the laws for pedestrians', 'No traffic laws, because bicycles are not vehicles', 'Only the speed limit laws'],
    why: 'State law treats bicycles as vehicles, so cyclists must obey the same traffic laws, including DWI laws.'
  },
  {
    q: 'What is the safest way to pass a bicyclist?',
    correct: 'Change lanes, with plenty of clearance and no oncoming traffic',
    wrong: ['Speed past closely so you spend less time beside the bike', 'Sound your horn and stay in the lane', 'Pass on the right shoulder'],
    why: 'Pass only with abundant clearance and no oncoming traffic; the safest way is to change lanes.'
  },
  {
    q: 'At night, what lights must a bicycle have?',
    correct: 'A white light on the front visible for 300 feet and a red light or reflector on the rear visible for 200 feet',
    wrong: ['A white light visible for 100 feet and no rear light', 'Only a rear red reflector', 'A headlight visible for 500 feet'],
    why: 'The law requires a front light visible for at least 300 feet and a red rear light or reflector visible for 200 feet.'
  },
  {
    q: 'Who must wear an approved bicycle helmet in North Carolina?',
    correct: 'All riders and passengers under age 16',
    wrong: ['Only riders under age 10', 'Only riders on busy roads', 'All riders of every age'],
    why: 'All bicycle riders and passengers under age 16 must wear an approved protective helmet.'
  },
  {
    q: 'Which way should a bicyclist ride on the road?',
    correct: 'With the flow of traffic, on the right side',
    wrong: ['Against traffic, so they can see cars coming', 'In the middle of the road', 'On the sidewalk whenever possible'],
    why: 'Bicyclists must ride on the right side of the road, with traffic, not facing it.'
  },
  {
    q: 'How much space must you leave when you pass a moped?',
    correct: 'At least two feet to the left',
    wrong: ['At least six inches', 'At least five feet', 'No set distance'],
    why: 'A moped travels on the right side of the lane, and you must stay at least two feet to its left when you pass.'
  },
  {
    q: 'May you pass a bicyclist while inside a roundabout?',
    correct: 'No, you should not pass a bicyclist in a roundabout',
    wrong: ['Yes, if you use the left lane', 'Yes, if the bicyclist waves you past', 'Yes, but only under 15 mph'],
    why: 'Drivers should not pass a bicyclist while inside the roundabout.'
  },
  {
    q: 'What blood alcohol concentration (BAC) means a driver is impaired in North Carolina?',
    correct: '0.08 percent or more',
    wrong: ['0.10 percent or more', '0.05 percent or more', '0.15 percent or more'],
    why: 'A driver is impaired at a BAC of 0.08 percent or more, or 0.04 or more in a commercial motor vehicle.'
  },
  {
    q: 'What BAC limit applies to a commercial motor vehicle driver?',
    correct: '0.04 percent',
    wrong: ['0.08 percent', '0.10 percent', '0.02 percent'],
    why: 'For a commercial motor vehicle the impaired level is 0.04 percent or more.'
  },
  {
    q: 'A driver under age 21 is convicted of driving with any amount of alcohol in the body. What happens?',
    correct: 'The license is revoked for one year',
    wrong: ['The license is suspended for 30 days', 'The driver gets a written warning', 'The driver pays a fine but keeps the license'],
    why: 'A driver under 21 convicted of driving with any alcohol or drugs in the body loses the license for one year.'
  },
  {
    q: 'You refuse a required breath or blood test after being charged with DWI. What happens?',
    correct: 'Your license is revoked immediately for at least 30 days, plus a minimum 12-month revocation',
    wrong: ['Nothing, because the test is optional', 'You pay a fine and keep driving', 'Your license is suspended for 24 hours'],
    why: 'Refusal brings immediate revocation for at least 30 days and an additional minimum 12-month revocation by DMV.'
  },
  {
    q: 'What is the penalty for a first DWI conviction?',
    correct: 'Mandatory license revocation for one year',
    wrong: ['A 30-day suspension', 'A six-month revocation', 'A fine with no revocation'],
    why: 'A first DWI conviction means mandatory revocation of the driver license for one year.'
  },
  {
    q: 'What does North Carolina law say about an open container of alcohol in the passenger area of a car?',
    correct: 'It is prohibited',
    wrong: ['It is allowed if the driver is over 21', 'It is allowed if the container is in a cup holder', 'It is allowed for passengers only'],
    why: 'DWI laws prohibit transporting an open container of any alcoholic beverage in the passenger area.'
  },
  {
    q: 'What kind of drug is alcohol, and what does that do to your driving?',
    correct: 'A depressant that slows brain functions and reaction time',
    wrong: ['A stimulant that sharpens reaction time', 'A medicine that improves night vision', 'A drug with no effect on driving'],
    why: 'Alcohol is a depressant, so it slows your ability to react, judge distance and do more than one thing at a time.'
  },
  {
    q: 'What is the only thing that sobers up a person who has been drinking?',
    correct: 'Time',
    wrong: ['Coffee', 'A big meal', 'A cold shower'],
    why: 'The handbook says the only thing that sobers up a drinker is time; coffee, food and cold showers do not work.'
  },
  {
    q: 'Who must wear a seat belt in a moving vehicle?',
    correct: 'The driver and all passengers',
    wrong: ['Only the driver and front passenger', 'Only passengers under 18', 'Only people in vehicles with air bags'],
    why: 'The driver and all passengers must have a seat belt properly fastened whenever the vehicle is moving.'
  },
  {
    q: 'Does an air bag replace a seat belt?',
    correct: 'No, everyone must still wear a seat belt',
    wrong: ['Yes, in the front seat', 'Yes, for children over age 8', 'Only on roads under 45 mph'],
    why: 'All occupants must wear seat belts even if the vehicle has air bags; air bags are supplemental protection.'
  },
  {
    q: 'A child is under age 8 and weighs less than 80 pounds. How must the child ride?',
    correct: 'In a weight-appropriate child passenger restraint system',
    wrong: ['With a lap belt only', 'In the front seat with a shoulder belt', 'On an adult passenger’s lap'],
    why: 'A child under age 8 and under 80 pounds must be secured in a weight-appropriate child passenger restraint system.'
  },
  {
    q: 'A vehicle has an active passenger-side front air bag and a rear seat. Where must a child under age 5 and under 40 pounds ride?',
    correct: 'In the rear seat, in a proper child restraint',
    wrong: ['In the front seat, in a proper child restraint', 'In the rear seat with a lap belt only', 'On the front passenger’s lap'],
    why: 'With a passenger-side air bag and a rear seat, a child under 5 and under 40 pounds must be properly secured in the rear seat.'
  },
  {
    q: 'Where should children age 12 and under ride?',
    correct: 'Buckled up in a rear seat',
    wrong: ['In the front seat with a shoulder belt', 'In the front seat if the car has air bags', 'Anywhere as long as they are buckled'],
    why: 'Children age 12 and under should ride buckled up in a rear seat.'
  },
  {
    q: 'Children under what age must be in an age and weight appropriate restraint?',
    correct: 'Under age 16',
    wrong: ['Under age 5', 'Under age 8', 'Under age 18'],
    why: 'Children under age 16 must be in an age and weight appropriate restraint or seat belt.'
  },
  {
    q: 'Who may ride in the open bed of a pickup truck?',
    correct: 'No one under age 16, except in limited cases listed by law',
    wrong: ['Anyone, if the driver drives slowly', 'Children under 12, if an adult is in the cab', 'Anyone over age 12'],
    why: 'North Carolina law prohibits children less than age 16 from riding in the open bed of a pickup truck.'
  },
  {
    q: 'During the first six months, when may a Level One limited learner permit holder drive?',
    correct: 'Between 5 a.m. and 9 p.m., with a supervising driver',
    wrong: ['At any hour, with a supervising driver', 'Between 9 a.m. and 5 p.m. only', 'Between 6 a.m. and 6 p.m. only'],
    why: 'For the first six months, a Level One permit allows driving from 5 a.m. to 9 p.m. with a supervising driver.'
  },
  {
    q: 'Who may be a supervising driver for a Level One permit holder?',
    correct: 'A parent, grandparent or guardian, or a responsible person approved by them, licensed at least five years',
    wrong: ['Any licensed driver over age 18', 'Any passenger over age 21', 'An older sibling with a learner permit'],
    why: 'A supervising driver must be a parent, grandparent or guardian, or an approved responsible person licensed for at least five years.'
  },
  {
    q: 'How long must you hold a Level One limited learner permit before applying for a Level Two license?',
    correct: 'Nine months',
    wrong: ['Three months', 'Six months', 'Twelve months'],
    why: 'You must hold a Level One permit for nine months before you can apply for a Limited Provisional License.'
  },
  {
    q: 'Who may sit in the front seat while a Level One permit holder drives?',
    correct: 'Only the driver and the supervising driver',
    wrong: ['One friend, if everyone wears a seat belt', 'Any two passengers', 'Two friends under age 21'],
    why: 'No one except the driver and the supervising driver is allowed in the front seat.'
  },
  {
    q: 'How many hours of driving must a Level One permit holder log before the Level Two application?',
    correct: '60 hours, with at least 10 hours at night',
    wrong: ['30 hours, with at least 5 at night', '50 hours, with at least 15 at night', '100 hours, with at least 20 at night'],
    why: 'The driving log must show at least 60 hours of operation, and at least 10 of those hours must be at night.'
  },
  {
    q: 'May a Level One permit holder use a cell phone while driving?',
    correct: 'No, except to call for help in an emergency',
    wrong: ['Yes, with hands-free equipment', 'Yes, while stopped at a light', 'Yes, with a supervising driver in the car'],
    why: 'A permit holder may not use a cell phone while driving, except to call about an emergency situation.'
  },
  {
    q: 'When may a Level Two limited provisional licensee drive without supervision?',
    correct: 'From 5 a.m. to 9 p.m., and to or from work or volunteer emergency service',
    wrong: ['At any hour of the day', 'Only between 9 a.m. and 5 p.m.', 'Only with a parent in the car'],
    why: 'A Level Two licensee may drive unsupervised from 5 a.m. to 9 p.m. and when driving directly to or from work.'
  },
  {
    q: 'How long must you hold a Level Two limited provisional license before applying for a Level Three full provisional license?',
    correct: 'Six months',
    wrong: ['Three months', 'Nine months', 'One year'],
    why: 'You must hold the Level Two license for at least six months before applying for a Full Provisional License.'
  },
  {
    q: 'While driving unsupervised on a Level Two license, how many passengers under 21 who are not household members may ride?',
    correct: 'One',
    wrong: ['Two', 'Three', 'None at any time'],
    why: 'A Level Two driver may carry one passenger under 21 who is not a member of the same household.'
  },
  {
    q: 'How many hours of driver education do you need before you can test for a learner permit?',
    correct: '30 hours of classroom instruction and 6 hours behind the wheel',
    wrong: ['10 hours of classroom instruction and 2 hours behind the wheel', '50 hours of classroom instruction and 10 hours behind the wheel', '20 hours of classroom instruction and no driving'],
    why: 'The driver education course must include at least 30 hours of classroom instruction and six hours behind the wheel.'
  },
  {
    q: 'A provisional licensee is convicted of driving after consuming any alcohol or drugs. What is the result?',
    correct: 'A one-year license revocation',
    wrong: ['A 30-day suspension', 'A warning letter from DMV', 'A $50 fine only'],
    why: 'It is unlawful for a provisional licensee to drive after consuming any alcohol or drugs; a conviction means a one-year revocation.'
  },
  {
    q: 'How many driver license points within three years can suspend your license?',
    correct: '12 points',
    wrong: ['5 points', '7 points', '20 points'],
    why: 'If you accumulate as many as 12 points within a three-year period, your license may be suspended.'
  },
  {
    q: 'At how many points may you be assigned to a driver improvement clinic?',
    correct: '7 points',
    wrong: ['3 points', '10 points', '12 points'],
    why: 'At seven points you may be assigned to a driver improvement clinic; completing it takes three points off your record.'
  },
  {
    q: 'What is the first suspension for accumulating too many driver license points?',
    correct: '60 days',
    wrong: ['10 days', '6 months', '12 months'],
    why: 'A point suspension is 60 days for the first time, 6 months for the second and 12 months for the third.'
  },
  {
    q: 'How do you signal a stop or a slowdown with your hand?',
    correct: 'Point your arm and hand down, palm facing back',
    wrong: ['Raise your arm straight up', 'Hold your arm straight out with your first finger pointing', 'Hold your arm out and bend the forearm up'],
    why: 'To signal stopping or slowing, point the arm and hand down with the palm facing back.'
  },
  {
    q: 'How do you signal a left turn with your hand?',
    correct: 'Hold the arm and hand straight out and point the first finger',
    wrong: ['Hold the arm out and the forearm up', 'Point the arm down, palm back', 'Circle the hand above the roof'],
    why: 'For a left turn, hold the arm and hand straight out and point the first finger.'
  },
  {
    q: 'How far before a turn must you signal when the speed limit is 45 mph or more?',
    correct: 'At least 200 feet',
    wrong: ['At least 50 feet', 'At least 100 feet', 'At least 500 feet'],
    why: 'Signal at least 100 feet before a turn, or at least 200 feet when the speed limit is 45 mph or more.'
  },
  {
    q: 'How fast should you back a vehicle?',
    correct: 'Not more than 10 mph',
    wrong: ['Not more than 25 mph', 'About 15 mph', 'As slowly as the car behind you allows'],
    why: 'Back very slowly, not more than 10 mph, steering with your left hand and looking over your right shoulder.'
  },
  {
    q: 'What should you do if your brakes fail?',
    correct: 'Shift to a lower gear and apply the emergency brake',
    wrong: ['Turn off the engine and coast', 'Pump the gas pedal and steer uphill', 'Put the car in park while moving'],
    why: 'Shift into a lower gear, release the clutch if there is one, and apply the emergency brake.'
  },
  {
    q: 'What do black-on-orange signs mean?',
    correct: 'You are entering a work zone',
    wrong: ['You are entering a school zone', 'A hospital is nearby', 'The road is one-way'],
    why: 'Orange warning signs with black messages are reserved for work zones, so stay alert and slow down.'
  },
  {
    q: 'What does the handbook say about passing farm equipment?',
    correct: 'Passing farm equipment in a no-passing zone is illegal and dangerous',
    wrong: ['You may always pass farm equipment, even on a curve', 'You must never pass farm equipment on any road', 'You may pass if you sound your horn'],
    why: 'It is illegal and very dangerous to pass farm equipment in a no-passing zone.'
  },
  {
    q: 'What should you do when you meet a funeral procession going the same way?',
    correct: 'Do not pass it or drive between its vehicles',
    wrong: ['Pass it quickly so you are not delayed', 'Drive between the vehicles if there is room', 'Sound your horn to warn the drivers'],
    why: 'You must not pass a funeral procession or knowingly drive between its vehicles.'
  },
  {
    q: 'An animal is standing in your lane at night. What should you do?',
    correct: 'Brake firmly, stay in your lane and try to stop in time',
    wrong: ['Swerve into the other lane', 'Speed up to pass before it moves', 'Turn off your headlights so it does not freeze'],
    why: 'Brake firmly, stay in your lane and try to stop; a sudden swerve can cause a worse crash.'
  },
  {
    q: 'How often should you stop and rest on a long drive?',
    correct: 'At least every two hours',
    wrong: ['Every 30 minutes', 'Every six hours', 'Only when you feel sleepy'],
    why: 'The handbook says to get out of the car at least every two hours to stretch and walk.'
  },
  {
    q: 'On which side of the road must you drive?',
    correct: 'The right side, except on one-way streets and while passing',
    wrong: ['The left side at all times', 'The center of the road', 'Whichever side has less traffic'],
    why: 'The law requires you to drive on the right side; the left side is legal only in cases such as passing or one-way streets.'
  },
  {
    q: 'When you drive slower than the posted limit on a multi-lane highway, which lane should you use?',
    correct: 'The extreme right lane, unless you are passing or turning left',
    wrong: ['The left lane, so faster traffic can pass on the right', 'Any lane, as long as you keep a steady speed', 'The center lane at all times'],
    why: 'When moving slower than the posted limit on a multi-lane highway, drive in the extreme right lane unless passing or turning left.'
  },
  {
    q: 'Who has the right of way at a crosswalk without a signal?',
    correct: 'A pedestrian in the marked or unmarked crosswalk',
    wrong: ['The driver, if no sign marks the crosswalk', 'Whichever arrives first', 'The driver turning right'],
    why: 'At intersections without signals, pedestrians have the right of way in marked or unmarked crosswalks.'
  },
  {
    q: 'A blind pedestrian with a white cane is crossing where there is no signal. What must you do?',
    correct: 'Give the pedestrian special consideration and the right of way',
    wrong: ['Sound your horn and drive on', 'Wait only if the cane touches your car', 'Drive around the pedestrian quickly'],
    why: 'The law gives a blind pedestrian special consideration when a white cane or guide dog is used.'
  }
];

window.SIGN_QUESTIONS = [
  {
    q: 'A red octagon with the word "STOP" in white letters is a stop sign. Why is the octagon shape used?',
    correct: 'It is used for stop signs only',
    wrong: ['It warns of a school zone', 'It marks a railroad crossing', 'It shows a speed limit'],
    why: 'The handbook says the octagonal shape is used for stop signs only, so you can recognize one from any side.'
  },
  {
    q: 'Which sign is red and white, shaped like a triangle with the point at the bottom?',
    correct: 'A yield sign',
    wrong: ['A stop sign', 'A warning sign for a curve', 'A no-passing sign'],
    why: 'The yield sign is a red and white triangle with the point at the bottom and the word YIELD at the top.'
  },
  {
    q: 'You see a yellow pennant-shaped sign on the left side of the road. What does it mark?',
    correct: 'The beginning of a no-passing zone',
    wrong: ['The start of a school zone', 'A railroad crossing', 'The end of a work zone'],
    why: 'The yellow pennant points to the beginning of the no-passing zone where the solid yellow line starts in your lane.'
  },
  {
    q: 'What do diamond-shaped signs with black symbols on a yellow background usually mean?',
    correct: 'A warning about a condition ahead',
    wrong: ['A regulation you must obey', 'A route number', 'A service such as fuel'],
    why: 'Diamond signs are warning signs, normally black on yellow, telling you to slow down and use extra care.'
  },
  {
    q: 'A diamond-shaped sign is orange with black letters. What does it warn of?',
    correct: 'Construction or maintenance work',
    wrong: ['A school crossing', 'A railroad crossing', 'A hospital ahead'],
    why: 'Black-on-orange diamond signs warn of construction or maintenance areas, so stay alert in the work zone.'
  },
  {
    q: 'Which shape warns of a school zone or school crossing?',
    correct: 'A five-sided pentagon',
    wrong: ['A four-sided diamond', 'A round circle', 'A three-sided triangle'],
    why: 'The five-sided pentagon sign warns of a school zone or school crossing where children may be present.'
  },
  {
    q: 'What does a round sign with a black cross and black "RR" letters on a yellow background mean?',
    correct: 'A railroad crossing is ahead',
    wrong: ['The railroad tracks are closed', 'You must turn around', 'A repair shop is nearby'],
    why: 'The circular yellow RR sign gives advance warning of a railroad crossing, so slow down and look both ways.'
  },
  {
    q: 'What is the X-shaped sign at a railroad crossing called, and what does it mean?',
    correct: 'A crossbuck; railroad crossing',
    wrong: ['A pennant; no-passing zone', 'A chevron; sharp curve', 'A placard; slow vehicle'],
    why: 'The crossbuck is mounted at the crossing itself, with RAILROAD CROSSING printed in black on the white crosspieces.'
  },
  {
    q: 'What kind of sign is rectangular and normally black and white or red and white?',
    correct: 'A regulatory sign, such as a speed limit or NO U-TURN',
    wrong: ['A warning sign for a curve', 'A guide sign showing distances', 'A railroad warning sign'],
    why: 'Rectangular black-and-white or red-and-white signs show speed limits and regulations you must obey.'
  },
  {
    q: 'What do blue and white signs show?',
    correct: 'A nearby hospital, Highway Patrol station or telephone',
    wrong: ['A construction zone', 'A no-passing zone', 'A school crossing'],
    why: 'Signs for a nearby hospital, Highway Patrol station or telephone are blue and white.'
  },
  {
    q: 'Rectangular signs may be green, brown or blue. What do these guide signs give you?',
    correct: 'Directions, routes and distances',
    wrong: ['Warnings about curves', 'Speed limits and rules', 'Railroad crossing warnings'],
    why: 'Guide and informational signs give directions, routes and distances; if you are lost, they help you find your way.'
  },
  {
    q: 'Which shape marks a North Carolina route?',
    correct: 'A diamond',
    wrong: ['A shield', 'An octagon', 'A pennant'],
    why: 'North Carolina route markers are diamond shaped; U.S. routes use a shield and interstates use a red, white and blue shield.'
  }
];
