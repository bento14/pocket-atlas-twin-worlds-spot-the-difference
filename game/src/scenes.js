/* Pocket Atlas — scene catalogue: names, difficulty ladder, time limits and
   every designed difference (position, click radius, and the line shown when
   it is found). Painters live in the scenes-*.js files. */
(function () {
  'use strict';
  function d(x, y, r, label) { return { x: x, y: y, r: r, label: label }; }

  window.PA.SCENES = [
    {
      id: 'farm', name: 'Sunrise Farmyard', level: 'Warm-up', time: 180,
      intro: 'Four differences are already circled for you — 6 still hide in the farmyard. Click either picture!',
      diffs: [
        d(92, 82, 42, 'The sun blushed pink!'),
        d(477, 326, 42, 'The barn door turned teal!'),
        d(128, 268, 44, 'The apples ripened to gold!'),
        d(238, 416, 24, 'The cow lost her bell!'),
        d(339, 212, 54, 'The windmill lost a blade!'),
        d(296, 462, 26, 'A chick joined the hens!'),
        d(66, 424, 26, 'That flower turned sky-blue!'),
        d(472, 446, 32, 'The tractor hub changed colour!'),
        d(300, 92, 26, 'One bird flew away!'),
        d(268, 274, 32, 'The scarecrow got a purple hat!')
      ]
    },
    {
      id: 'bookshop', name: 'Rainy Bookshop Corner', level: 'Tricky', time: 210,
      intro: 'Rain, books and one very patient cat. Twelve changes hide on this corner.',
      diffs: [
        d(320, 294, 48, 'The awning stripes turned teal!'),
        d(108, 252, 28, 'The street lamp went dark!'),
        d(322, 406, 30, 'The bicycle basket bloomed purple!'),
        d(182, 192, 36, 'The window cat slipped away!'),
        d(320, 108, 32, 'The gable clock jumped backwards!'),
        d(420, 458, 36, 'A duck claimed the puddle!'),
        d(560, 373, 32, 'The mailbox turned teal!'),
        d(380, 185, 38, 'The curtains changed colour!'),
        d(497, 320, 28, 'The poster star became a moon!'),
        d(600, 38, 38, 'The chimney smoke thinned out!'),
        d(432, 382, 28, 'The wreath bow turned gold!'),
        d(150, 380, 50, 'The umbrella turned sunny yellow!')
      ]
    },
    {
      id: 'balloon', name: 'Balloon Festival', level: 'Sneaky', time: 225,
      intro: 'Twelve changes drift over the festival meadow. Watch the sky AND the crowd.',
      diffs: [
        d(171, 196, 46, 'One stripe of the big balloon turned gold!'),
        d(196, 269, 22, 'The basket flag turned sky-blue!'),
        d(166, 284, 22, 'The pilot swapped her hat!'),
        d(392, 150, 60, 'A whole balloon vanished into cloud!'),
        d(300, 84, 32, 'The far balloon changed colours!'),
        d(462, 124, 40, 'A kite crashed the festival!'),
        d(330, 452, 46, 'The middle tent turned blue!'),
        d(133, 390, 28, 'The tent pennant changed colour!'),
        d(243, 427, 22, 'One bunting flag went midnight-black!'),
        d(300, 447, 26, 'A festival hat turned red!'),
        d(338, 472, 22, 'A small fan joined the crowd!'),
        d(164, 104, 28, 'An extra bird joined the flock!')
      ]
    },
    {
      id: 'snow', name: 'Snowy Ski Lodge', level: 'Expert', time: 240,
      intro: 'Twelve changes in the cold. The snowman is not telling.',
      diffs: [
        d(556, 74, 40, 'The moon flipped its crescent!'),
        d(312, 353, 30, 'A lodge window went dark!'),
        d(494, 396, 26, 'The snowman changed his scarf!'),
        d(518, 371, 20, 'The snowman grew a longer nose!'),
        d(146, 472, 42, 'The sled turned teal!'),
        d(330, 190, 36, 'A ski-lift rider vanished!'),
        d(424, 178, 36, 'The chimney smoke shrank!'),
        d(398, 320, 42, 'Three icicles melted away!'),
        d(320, 304, 24, 'The lodge sign star turned blue!'),
        d(84, 392, 46, 'The pine ornaments turned ice-blue!'),
        d(240, 464, 44, 'A fox trotted into the snow!'),
        d(150, 64, 28, 'A bright star appeared!')
      ]
    },
    {
      id: 'train', name: 'Vintage Train Station', level: 'Master', time: 255,
      intro: 'Thirteen changes before the Maplewood express departs. Mind the signal!',
      diffs: [
        d(380, 352, 36, 'The first carriage turned blue!'),
        d(502, 348, 48, 'The second carriage stripe turned pink!'),
        d(614, 313, 32, 'The signal flipped to green!'),
        d(495, 140, 34, 'The station clock jumped!'),
        d(46, 395, 32, 'The suitcase stripe turned gold!'),
        d(140, 190, 46, 'Two steam puffs drifted off!'),
        d(185, 268, 28, "The driver's cap turned red!"),
        d(302, 310, 28, 'A passenger left her seat!'),
        d(30, 288, 28, 'The platform lamp went dark!'),
        d(122, 384, 46, 'The driving wheels turned sky-blue!'),
        d(366, 326, 32, 'The balloon turned teal!'),
        d(495, 245, 42, 'The station sign lost a letter O!'),
        d(346, 52, 28, 'One bird flew off!')
      ]
    },
    {
      id: 'rooftop', name: 'Rooftop Cat Garden', level: 'Grand Master', time: 270,
      intro: 'Thirteen changes among the cats, laundry and string lights.',
      diffs: [
        d(222, 384, 24, 'The hero cat lost her bell!'),
        d(158, 350, 28, 'Stripes appeared on that tail!'),
        d(268, 285, 26, 'One string bulb burned out!'),
        d(375, 273, 26, 'One string bulb turned white!'),
        d(470, 292, 36, 'The laundry shirt turned green!'),
        d(560, 290, 30, 'A sock blew away!'),
        d(195, 428, 48, 'The planter flowers turned blue!'),
        d(108, 322, 38, 'The sleeping cat turned ginger!'),
        d(522, 324, 32, 'An extra pigeon landed!'),
        d(482, 161, 38, 'The water-tower band turned teal!'),
        d(470, 428, 38, 'The watering can turned red!'),
        d(72, 226, 38, 'The chimney smoke became a heart!'),
        d(100, 418, 36, "The gnome's hat turned teal!")
      ]
    },
    {
      id: 'observatory', name: "Wizard's Observatory", level: 'Grand Finale', time: 300,
      intro: 'Fourteen changes in the tower. The owl saw everything and says nothing.',
      diffs: [
        d(356, 96, 38, 'The moon became a crescent!'),
        d(338, 168, 28, 'A new star joined the constellation!'),
        d(420, 275, 42, 'The telescope turned purple and tilted!'),
        d(196, 63, 30, 'The lantern flame turned teal!'),
        d(90, 236, 30, 'One spellbook turned white!'),
        d(128, 168, 30, 'The hourglass vanished!'),
        d(532, 178, 30, 'A potion turned pink!'),
        d(600, 258, 30, 'An extra potion appeared!'),
        d(249, 350, 28, 'The spellbook star turned red!'),
        d(344, 352, 24, 'A candle went out!'),
        d(320, 462, 36, 'The rug medallion turned blue!'),
        d(404, 352, 32, 'The crystal ball glows pink now!'),
        d(556, 310, 32, 'The owl closed her eyes!'),
        d(96, 322, 32, 'A star fell off the wizard hat!')
      ]
    }
  ];
})();
