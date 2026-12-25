// The display date lives with each sculpture. These notes distinguish making,
// design and sighting, and use stable archive filenames rather than strip order.
export interface Finding {
  slug: string;
  kind: string;
  text: string;
  images: [file: string, caption: string][];
  comparison?: {
    title: string;
    text: string;
    images: Finding["images"];
  };
  links: { href: string; label: string }[];
}

function film(id: string, seconds: number, title: string) {
  const time = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  return { href: `https://www.youtube.com/watch?v=${id}&t=${seconds}s`, label: `${title} · ${time}` };
}
export const morton = (s: number, title: string) => film("ymttLRF78U8", s, title);
export const kestrel = (s: number, title: string) => film("3X4v0vYhge0", s, title);
export const impactReport = {
  href: "https://www.kestreltrust.org/wp-content/uploads/2022/05/2021-Annual-Impact-Report.pdf#page=2",
  label: "The Dancers in Kestrel’s 2021 report, p. 2",
};
export const article = (page: number, label: string) => ({
  href: `https://shutesbury.org/sites/default/files/The%20gift%20of%20Julian%20Janowitz.pdf#page=${page}`,
  label,
});

export const aliases: Record<string, string> = {
  tetris: "Man",
  stargate: "Woman",
  dinosaur: "Ceratium Hirondinella",
};

export const findings: Finding[] = [
  {
    slug: "tetris",
    kind: "Film credit",
    text: "Julian wanted the diagonal to look ready for takeoff. Only later did he see the figure as masculine and imagine its companion. Morton shows the five-by-five grid as Man (1989), with the white ring already visible in the distance. His camera establishes that both stood here by 2007. The title card dates the work. The date it first stood on this stone is uncertain.",
    images: [
      ["20260708_223030_flatbed_001.jpg", "The red grid"],
      ["20260708_223728_flatbed_001.jpg", "Winter view"],
      ["/research/blocks.webp", "Block study"],
      ["/research/diagonals.webp", "Diagonals"],
      ["/research/square.webp", "The square"],
      ["20260708_223406_flatbed_001.jpg", "Lit grid"],
    ],
    links: [morton(1492, "Man · 1989"), morton(1486, "Julian’s account"), morton(1067, "Model of Beauty · 1996"), morton(2075, "Film credits"), { href: "#research-maps", label: "Compare aerials" }],
    comparison: {
      title: "Which studies belong to Tetris?",
      text: "The same little face on a teal background hangs over the bench in both frame photographs. The workshop is the same. The pictures could still be years apart. The Dancers seem to be outside the window in a third print, where the red sheets could belong to several projects. The amber block has a similar diagonal with much longer panes. The page about turning eighty shows a stepped column. Julian turned eighty in 2009, two years after Morton’s film.",
      images: [
        ["/research/tetris-wall.webp", "Above the square"],
        ["/research/stargate-wall.webp", "Above the ring"],
        ["20260708_191532_flatbed_001.jpg", "Square frame"],
        ["20260708_225141_flatbed_002.jpg", "Ring frame"],
        ["20260708_222726_flatbed_002.jpg", "Glazing"],
        ["20260708_222839_flatbed_002.jpg", "Right window"],
        ["20260708_223129_flatbed_001.jpg", "Amber block"],
        ["/research/eighty.webp", "Turning eighty"],
      ],
    },
  },
  {
    slug: "jo-bird",
    kind: "Film credit",
    text: "Jo Bird was named after Jo Ellen. The film’s title card dates the work to 1995 and specifies a 25-foot mast. The print of the exposed ribs shows sockets strung along the wing. The curved rows of small panes predate the stepped Four Stages drawing. In the twilight sequence the wing and the Dancers share the same view of the pond.",
    images: [
      ["20260709_161521_flatbed_001.jpg", "Lit wing"],
      ["20260709_161436_flatbed_002.jpg", "Ribs and sockets"],
      ["20260709_161521_flatbed_002.jpg", "Raising the mast"],
    ],
    links: [morton(1804, "Jo Bird · 1995"), morton(1986, "Across the pond"), { href: "#research-aspire-to-grace", label: "Compare the calendars" }],
  },
  {
    slug: "four-stages-of-evolution",
    kind: "Sketchbook",
    text: "An October 29, 1997 study calls for white opalescent glass and thin deep red lines. A December page with four forms is a possible intermediate idea. The strongest match is January 8, 1998. Three stepped elevations share the same central shaft. In the installation print two columns are already on the slab as a loader lowers the largest form.",
    images: [
      ["/research/shaft-october-1997.webp", "Oct 29, 1997"],
      ["/research/wheels-december-1997.webp", "Dec 3, 1997"],
      ["/research/four-stages-1998.webp", "Jan 8, 1998"],
      ["20260708_185622_flatbed_001.jpg", "Red insets"],
      ["20260708_190308_flatbed_001.jpg", "The lift"],
      ["20260708_185910_flatbed_001.jpg", "All four"],
      ["20260708_190155_flatbed_002.jpg", "After dark"],
    ],
    links: [{ href: "#research-geometric-torch", label: "The flame above the loader" }],
  },
  {
    slug: "shed-torch",
    kind: "Sketchbook",
    text: "On January 12 and 13, Julian varied the crest of a windblown flame above a low band of blue. In the workshop photo the drawing is propped just behind the frame. These are the earliest securely matched torch studies here. They precede the ring drawing by two months. The numbering follows the path. The order in which Julian made the five torches is unknown.",
    images: [
      ["/research/flames-january-12.webp", "January 12"],
      ["/research/flames-variants.webp", "Variations"],
      ["/research/flame-january-13.webp", "January 13"],
      ["20260708_174832_flatbed_001.jpg", "On the bench"],
      ["20260708_152508_flatbed_002.jpg", "First panes"],
      ["20260807_202252_IMG_9843.jpeg", "The crest"],
    ],
    links: [],
  },
  {
    slug: "saguaro-cactus",
    kind: "Film credit",
    text: "The yellow branches in Morton’s film match the cactus in the old room photograph. Follow a row of small panes into the fork. In the same sequence Julian describes his decades of working with glass and his love of the light that comes from inside.",
    images: [
      ["20260709_165923_flatbed_001.jpg", "In the house"],
      ["20260709_194312_IMG_9608.jpeg", "The fork"],
    ],
    links: [morton(904, "Saguaro Cactus · 2000")],
  },
  {
    slug: "the-dancers",
    kind: "Dated print",
    text: "An orange camera stamp on the pond view reads May 21, 2002. Assuming the clock was set correctly, this gives a latest date for their arrival. Hunter Styles reports that the figures proved too big for the house, so Julian took them outside by tractor. Morton names the Dancers without a year. The two installations could have taken place in either order.",
    images: [
      ["20260709_160653_flatbed_002.jpg", "May 21, 2002"],
      ["/research/pond-date.webp", "Camera stamp"],
      ["20260709_154308_flatbed_001.jpg", "Doorway"],
      ["20260709_155445_flatbed_002.jpg", "Under the bucket"],
      ["20260709_155733_flatbed_002.jpg", "The move"],
      ["20260709_155614_flatbed_002.jpg", "At the base"],
      ["20260709_154437_flatbed_001.jpg", "With Julian"],
      ["20260709_154531_flatbed_002.jpg", "Sockets"],
      ["20260709_154932_flatbed_002.jpg", "Glass going on"],
      ["20260709_160556_flatbed_002.jpg", "Curved joint"],
      ["20260709_160502_flatbed_002.jpg", "Lit figures"],
      ["20201006_182221_video_1_b38c657c.jpg", "Arch"],
      ["20201006_182234_3A39D1C5-9541-4FDF-91E1-C8E822DF683E.jpeg", "Crossing"],
    ],
    links: [morton(1749, "Dancers"), article(3, "The tractor story, p. 3"), kestrel(121, "Julian on intimacy"), impactReport],
  },
  {
    slug: "aspire-to-grace",
    kind: "Relative date",
    text: "Aspire stands on its stone to the right of the shop as the Dancers come out. If these prints show their first trip to the pond, Aspire was up by May 2002. The prints could also record a later trip for repairs. Morton filmed it by 2007. Broad sheets of metal leave long, slender paths for the light, while the Dancers turn a corner one small pane at a time. The workshop calendar suggests a possible link to Jo Bird in 1995.",
    images: [
      ["20260709_155445_flatbed_002.jpg", "Right of the door"],
      ["20260709_155733_flatbed_002.jpg", "Farther out"],
      ["20260709_160653_flatbed_002.jpg", "Pond date"],
      ["20260708_181505_flatbed_002.jpg", "Sketchbook"],
      ["20260708_181417_flatbed_002.jpg", "Metal surfaces"],
      ["20260708_181505_flatbed_001.jpg", "Sockets"],
      ["20200917_164852_C78A9494-5104-475B-8854-31B2D93F5497.jpeg", "Daylight"],
      ["20260625_205020_3012B21F-4C50-4455-9418-46DCDC3FA2D2.jpeg", "After dark"],
    ],
    links: [morton(2044, "Aspire at dusk"), article(3, "The move, p. 3"), morton(1804, "Jo Bird · 1995")],
    comparison: {
      title: "Two calendars on the workshop wall",
      text: "The calendar behind Jo Bird’s wing appears to show a 30-day month starting on Friday. Behind Aspire, the 3rd and 10th fall in the same left column. A clipping covers the same corner. September 1995 fits Jo Bird’s film date. But September 1989 and June 1990 fit the grid too, and that clipping could have held the page in place for years.",
      images: [
        ["/research/bird-calendar.webp", "Behind Jo Bird"],
        ["/research/aspire-calendar.webp", "Behind Aspire"],
        ["20260709_161436_flatbed_002.jpg", "Jo Bird in the workshop"],
        ["20260708_182800_flatbed_001.jpg", "Aspire workshop"],
      ],
    },
  },
  {
    slug: "stargate",
    kind: "Film credit",
    text: "The March 15, 1999 sketch shows two views of the ring. Julian’s notes ask how to light it from within. On a calculation sheet he estimates 323 feet of quarter-inch material and allows 350 feet including bracing. The film dates Woman to 2002, thirteen years after Man. The ring also appears in the distance to the left when Morton introduces Man. Julian links the ring to the moon and the web to a woman spinning.",
    images: [
      ["/research/ring-march-1999.webp", "March 15, 1999"],
      ["/research/ring-date.webp", "The margin"],
      ["/research/circumferences.webp", "Calculations"],
      ["20260708_225053_flatbed_002.jpg", "On the floor"],
      ["20260708_230114_flatbed_001.jpg", "Light inside"],
      ["20260708_230602_flatbed_002.jpg", "Glazing"],
      ["20260708_230836_flatbed_001.jpg", "Seams"],
      ["20260708_231300_flatbed_001.jpg", "Autumn"],
      ["20211023_070104_IMG_1257.jpeg", "The opening"],
    ],
    links: [morton(1537, "Woman · 2002"), morton(1524, "The web"), { href: "https://shutesbury.org/sites/default/files/offices_committees/open_space_cmte/OpenSpace%26RecreationPlan_2022-2029_FINAL_reduced.pdf#page=144", label: "Open Space Plan, p. 144" }, morton(1486, "How the pair began"), { href: "#research-maps", label: "Compare aerials" }],
  },
  {
    slug: "blood-from-a-stone",
    kind: "Film credit",
    text: "The sharp outline and single red drop distinguish this light from its neighbor in the film. Broad planes surround a cluster of tiny panes. Julian was still using both approaches in 2005.",
    images: [
      ["/research/blood-study.webp", "The study"],
      ["20260807_185658_IMG_9753.jpeg", "The drop"],
    ],
    links: [morton(313, "Blood from a Stone · 2005"), morton(302, "The two lights")],
  },
  {
    slug: "wood-seal-and-eel",
    kind: "Film credit",
    text: "Morton identifies the material as oak. Julian tried to make the ultimate S-curve, was dissatisfied and made another. Once he hung the curves he recognized the animals. In the film he sets them swinging.",
    images: [
      ["20230115_110315_BC2A8272-6380-4950-A7D7-B26CDEE157FC.jpeg", "One oak curve"],
      ["20260730_190140_IMG_9718.jpeg", "Hanging curve"],
    ],
    links: [morton(1435, "The Seal and the Eel · 2006"), morton(1394, "The two attempts"), morton(1455, "In motion"), morton(320, "Why the S-curve")],
  },
  {
    slug: "geometric-torch",
    kind: "Film sighting",
    text: "Look above the loader to the left. The orange points on the bank resemble this torch. If the match holds, it was already standing when the biggest of the Four Stages was lowered into place. A night view shows two lights beyond the group. The nearer flame has a different profile. Neither print gives a year. The 1998 estimate comes from the dated Four Stages drawing and assumes a short interval before installation.",
    images: [
      ["20260708_190308_flatbed_001.jpg", "Above the loader"],
      ["/research/torch-on-bank.webp", "Detail of the bank"],
      ["20200917_170840_0DE24ABA-340B-48A4-8BCC-7498B5B8C763.jpeg", "Geometric Torch"],
      ["20260708_190308_flatbed_002.jpg", "Two lights beyond"],
      ["/research/flame-at-night.webp", "Night detail"],
    ],
    links: [morton(2015, "The faceted flame")],
  },
  {
    slug: "the-gun",
    kind: "Film sighting",
    text: "The white shaft and red tip stand out in the film. Hunter Styles noticed how the shape changes from a candle to a pistol as you pass it. Compare the old end view with the profile. The date places it tentatively with the other upright lights along the drive around 2000. Morton filmed it in 2007.",
    images: [
      ["20260709_170856_flatbed_001.jpg", "From behind"],
      ["20200917_170545_453EB929-23DA-4A5A-9674-796992AB0981.jpeg", "In profile"],
    ],
    links: [morton(2010, "At dusk"), article(1, "The approach, p. 1")],
  },
  {
    slug: "the-well",
    kind: "Film sighting",
    text: "A close view near the end of the film reveals the two halves of the globe. The stone surround is easier to see in the winter print. The date is a loose comparison with the curved, internally lit forms of the turn of the century. The first firm sighting is in 2007.",
    images: [
      ["20260708_180805_flatbed_001.jpg", "Snow"],
      ["20210320_165808_2147BE57-A468-42F4-864B-C59F03688183.jpeg", "The globe"],
    ],
    links: [morton(2040, "Two colors"), { href: "#research-wood-seal-and-eel", label: "The S-curve in oak" }],
  },
  {
    slug: "tulip-torch",
    kind: "Film sighting",
    text: "Look for the high, cupped flame on the drive near Aspire. Its long seams curl toward separate tips. The closing views establish a sighting without dating the installation. Its slender ribs and twisting outline suggest the group of flame studies from 1999 and 2000.",
    images: [
      ["20260708_150307_flatbed_001.jpg", "Old night view"],
      ["20231019_180915_E3F00B4F-583C-4592-AAF6-3430A8962430.jpeg", "Upright ribs"],
    ],
    links: [morton(1979, "The driveway"), morton(2031, "The tulip profile")],
  },
  {
    slug: "dinosaur",
    kind: "Film sighting",
    text: "The four-pointed canopy in the rafters has an unexpected title in the film. Ceratium Hirondinella is the spelling on the card. Julian talks about how a familiar shape can return to him years after he has made something. The estimate rests on the web of small panes and curved ribs, also seen in the cactus and ring around 2000. The canopy was in place when Morton filmed it in 2007.",
    images: [
      ["20260709_164944_flatbed_002.jpg", "Rafter print"],
      ["20260807_185749_IMG_9757.jpeg", "The canopy"],
    ],
    links: [morton(953, "The title card")],
  },
  {
    slug: "dining-room-flowers",
    kind: "Film sighting",
    text: "The narrow-necked hanging flower appears beside Blood from a Stone. The 2005 date in the next shot belongs to the angular lamp. The wider flower appears in a print with the cactus, which gives no date for the flower itself. The estimate groups these domestic lights with the cactus on the basis of their shared setting.",
    images: [
      ["20260709_165321_flatbed_002.jpg", "Narrow neck"],
      ["20260709_165321_flatbed_001.jpg", "From below"],
      ["20260709_165708_flatbed_002.jpg", "With the cactus"],
    ],
    links: [morton(302, "Two lights together"), morton(313, "The next title card")],
  },
  {
    slug: "torch-2-fire",
    kind: "Photograph",
    text: "The pointed crest rises above a surface of small, uneven red panes. Several flames appear in the 2007 film. The middle views are too brief to distinguish Fire and Land Bridge with confidence. A September 2020 photograph gives a secure sighting. The estimate places Fire alongside the 1999 flame studies, on the strength of its pointed crest and blue base.",
    images: [
      ["20200917_171027_2AF14800-CBAB-4484-9DE0-1CE0496183B8.jpeg", "September 2020"],
      ["20260807_194602_IMG_9770.jpeg", "Fire"],
      ["20260807_194523_IMG_9767.jpeg", "Land Bridge"],
    ],
    links: [morton(2020, "The middle torches"), morton(2025, "The blue base"), { href: "#research-shed-torch", label: "January 1999 flame studies" }],
  },
  {
    slug: "torch-3-land-bridge",
    kind: "Sketchbook",
    text: "A page filed with Land Bridge shows a tall, twisting flame. The month and year are legible in the margin. Its single curling tip could also belong to another design. The drawing is the basis for the estimate.",
    images: [
      ["/research/flame-april-2000.webp", "April 2000"],
      ["20260708_172138_flatbed_001.jpg", "An old print"],
      ["20260807_194523_IMG_9767.jpeg", "Land Bridge"],
      ["20260807_194602_IMG_9770.jpeg", "Fire"],
      ["20231019_180915_E3F00B4F-583C-4592-AAF6-3430A8962430.jpeg", "Tulip"],
    ],
    links: [morton(2020, "Flames at dusk")],
  },
  {
    slug: "porch-light",
    kind: "Sketchbook",
    text: "The lower drawing on a page apparently dated November 1997 shows a long box with a circular detail. Compare the red dot on the light by the porch. The dedication leaves open whether this sketch was meant for another household.",
    images: [
      ["/research/lamp-november-1997.webp", "Lower drawing"],
      ["20260708_171557_flatbed_001.jpg", "Red dot"],
      ["20260708_150943_flatbed_001.jpg", "The approach"],
      ["20230616_202956_IMG_4274.jpg", "Porch Light"],
    ],
    links: [{ href: "https://gazettenet.com/2017/02/15/the-gift-of-julian-janowitz-7296781/", label: "Julian on furnishing the house · Hunter Styles, 2017" }],
  },
  {
    slug: "welcome-sconce",
    kind: "Photograph",
    text: "The small red light set into the roadside stone appears in a photograph from September 17, 2020. The stone also features in the later mailbox project. The date of the sconce’s installation remains open. The estimate groups it with the angular, red-accented outdoor lights from around 2000. The first dated photograph is much later.",
    images: [
      ["20200917_170656_508CE49D-D564-4819-99A0-3B436736A77B.jpeg", "September 2020"],
      ["20260718_110755_IMG_9662.jpeg", "The stone"],
    ],
    links: [{ href: "#research-the-mailbox", label: "The mailbox design" }],
  },
  {
    slug: "dam-light",
    kind: "Photograph",
    text: "A September 17, 2020 photograph records the pointed lantern on its stone at the dam. The later photographs help establish the location. No dated drawing or title card has surfaced. Its pointed facets recall the roadside sconce. Both dates are broad estimates based on their resemblance to the other outdoor lights.",
    images: [
      ["20200917_165207_D0EA2356-2F66-4679-BCBA-457515A49653.jpeg", "September 2020"],
      ["20231019_181052_IMG_4974.jpeg", "Later view"],
    ],
    links: [{ href: "https://www.kestreltrust.org/news/julian-janowitz-gift-art-nature/", label: "Kestrel on the old mill dams" }],
  },
  {
    slug: "gourd",
    kind: "Film sighting",
    text: "A long curved neck and a round green base identify the Gourd in Kestrel’s film. The interview was recorded in March 2018. The film gives no separate date for this interior view. The late 1970s placement rests on the rounded, white-bordered prints and the house’s completion in 1976. The paper cannot establish the lamp’s age.",
    images: [
      ["20260709_164502_flatbed_001.jpg", "Reflected gourd"],
      ["20260709_164606_flatbed_002.jpg", "Outline"],
    ],
    links: [kestrel(74, "The Gourd"), kestrel(30, "Interview date")],
  },
  {
    slug: "lower-bedroom",
    kind: "Film sighting",
    text: "The red and blue swept form in the house matches an old print and a later photograph. Kestrel does not date this shot separately from the interview. The mid-1980s placement is a broad estimate between the early domestic lamps and the dated outdoor glass. The photographs do not fix a year.",
    images: [
      ["20260709_164819_flatbed_001.jpg", "The old print"],
      ["20260807_185905_IMG_9759.jpeg", "Bedroom light"],
    ],
    links: [kestrel(62, "The bedroom lamp")],
  },
  {
    slug: "mystery-miscellaneous",
    kind: "Film & sketchbook",
    text: "The glowing pink elbow matches the lamp that Morton calls Sapien Crego or Thinking Shrimp. The film gives us its name and a view of it in the house by 2007. The estimated year belongs to the post light drawing below. The pink lamp has no separate date.",
    images: [
      ["20260709_162247_flatbed_001.jpg", "Thinking Shrimp"],
      ["20260709_162247_flatbed_002.jpg", "Opposite view"],
    ],
    links: [morton(932, "Thinking Shrimp"), kestrel(54, "On the couch")],
    comparison: {
      title: "Look over Julian’s shoulder",
      text: "A separate pencil study marked 2-01 shows a light twisting up from a square post. Look to the left of Julian in the portrait. The narrow neck, flared shoulders and little flat cap all seem to match. February 2001 is a likely date for the drawing. The portrait is undated.",
      images: [
        ["/research/unidentified-study.webp", "February 2001?"],
        ["/research/lamp-detail.webp", "The cap and neck"],
        ["20260709_162426_flatbed_002.jpg", "Full portrait"],
      ],
    },
  },
  {
    slug: "quartz-crystal",
    kind: "Sketchbook",
    text: "The full sheet reads 6-7-01 in the upper left. The gallery crop omits that corner and turns the drawing upside down. Compare the angled cut at the end of the yellow form with the red facet above the lamp’s long vertical seam. June 7, 2001 dates a possible study. The finished lamp appears in an undated room photograph, left of the bookshelves.",
    images: [
      ["/research/quartz-study.webp", "Full sheet"],
      ["/research/quartz-date.webp", "June 7, 2001"],
      ["20260709_170101_flatbed_001.jpg", "Room print"],
      ["20260807_180310_flatbed_001.jpg", "Gallery crop"],
      ["20260807_185718_IMG_9754.jpeg", "Quartz Crystal"],
      ["20260807_185723_IMG_9755.jpeg", "Red facet"],
    ],
    links: [],
  },
  {
    slug: "sea-lamp",
    kind: "Archive print",
    text: "Two room prints show the light from different angles. The rounded borders suggest an early print, though the paper can only give a rough sense of period.",
    images: [
      ["20260709_165136_flatbed_001.jpg", "The light"],
      ["20260709_170009_flatbed_001.jpg", "The room"],
    ],
    links: [],
  },
  {
    slug: "unfinished-shed-dancers",
    kind: "Archive print",
    text: "The frame and small colored panes recall the dancers by the water. The estimate assumes Julian returned to the design some years after the pond figures. The frames could also record an earlier experiment.",
    images: [
      ["20260709_164111_flatbed_001.jpg", "Open frame"],
      ["20260709_164021_flatbed_001.jpg", "Small panes"],
    ],
    links: [],
  },
  {
    slug: "hoopla-pyramid",
    kind: "Construction photos",
    text: "June 2024 photographs show the triangular panels laid out separately. By July 30 the pyramid stood in the clearing. The August 2025 photographs show further work on the pyramid.",
    images: [
      ["20240624_064432_IMG_6059.jpeg", "June 2024"],
      ["20240730_082505_8D56F988-5478-4341-98C7-479AEE650E0A.jpeg", "July 2024"],
      ["20250810_152907_10A48C48-FA57-42F1-9117-931C74B8DAF8.jpeg", "August 2025"],
      ["20250823_160631_71A1F49B-828C-413D-8A6A-3D8118DC5F34.jpeg", "Outdoors again"],
    ],
    links: [],
  },
  {
    slug: "the-mailbox",
    kind: "Construction photos",
    text: "Photographs from July and August 2026 follow the copper and glass mailbox from an open frame to the finished chevron pattern.",
    images: [
      ["20260704_090403_IMG_9593.jpeg", "July 4"],
      ["20260716_132832_IMG_9653.jpeg", "Copperwork"],
      ["20260818_165618_IMG_9917.jpeg", "August 18"],
    ],
    links: [],
  },
];
