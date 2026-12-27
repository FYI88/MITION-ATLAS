// Name | What changes | Example brief | Implementation
const chapters = {
  Scroll: [
    "Parallax scrolling|Layers travel at different speeds, making a flat scene feel deep.|Move the near ridge twice as far as the distant peaks as the reader scrolls. Keep the sky still.|CSS view timeline",
    "Scrollytelling|Scrolling through chapters changes a visual as the narrative develops.|Tell the story of a sunrise in three scroll chapters. Update the sky and caption together.|IntersectionObserver",
    "Scroll scrubbing|Scroll position sets the playhead. Scrolling back rewinds the action.|Tie a product turntable to one viewport of travel. Let readers reverse the spin.|GSAP ScrollTrigger scrub",
    "Section pinning|One element stays in view while nearby content travels past it.|Pin the product number beside three specifications. Release it at the last line.|CSS position: sticky",
    "Horizontal scroll|A sequence moves sideways to reveal the next panel.|Pan a strip of project posters from right to left during one section of vertical scrolling.|translateX + scroll progress",
    "Scroll snapping|A scrolling surface settles at defined resting points.|Snap the case studies to their centers after a swipe. Leave enough of the next slide visible to hint at it.|CSS scroll-snap-type",
  ],
  Typography: [
    "Kinetic typography|Movement gives words a rhythm or reinforces their meaning.|Stretch the word Move on entry, then let it settle into readable type.|CSS transforms",
    "Split text|Letters, words or lines animate as separate pieces.|Lift the headline one letter at a time from behind its baseline. Expose one phrase to screen readers.|GSAP SplitText",
    "Text scramble|Temporary symbols resolve into the final letters.|Decode the project title from left to right in under a second. Keep the real title in the markup.|GSAP ScrambleTextPlugin",
    "Variable type|A font axis changes continuously between styles in a single file.|Increase the headline weight from 200 to 900 as the pointer moves right. Reserve space for its widest state.|CSS font-weight",
    "Marquee|Repeated content moves across a continuous strip.|Loop the studio name across the footer without a seam. Include a pause button.|CSS keyframes",
    "Text masking|The shapes of letters act as windows onto another surface.|Reveal moving bands of sunset color inside a bold, stationary title.|background-clip: text",
  ],
  Interaction: [
    "Magnetic button|A target shifts toward a nearby pointer and springs back on exit.|Pull the call-to-action slightly toward the cursor. Keep its hit area fixed and support keyboard focus.|Pointer Events + spring",
    "Cursor trail|A sequence of marks follows the recent path of a pointer.|Trail six shrinking dots behind the pointer on the hero. Fade them when it leaves.|Pointer Events + canvas",
    "Spotlight reveal|A movable aperture reveals a hidden layer.|Use a circular spotlight to uncover the grid beneath the cover. Allow dragging on touchscreens.|CSS radial-gradient mask",
    "Hover tilt|The angle of a surface responds to pointer position.|Tilt the ticket toward the pointer by up to 15 degrees. Return it to level on exit.|CSS perspective",
    "Microinteraction|A small visual response confirms one action.|Fill a star and give it a short pop when someone saves a project. Reverse the fill on removal.|aria-pressed + CSS",
    "Drag to explore|Direct manipulation lets a visitor inspect a scene.|Let visitors drag a sculpture to rotate it. Add arrow keys for precise turns.|Pointer capture",
  ],
  Transitions: [
    "View transition|The browser can blend snapshots of two interface states.|Crossfade the gallery from day to night when the theme changes. Switch instantly if unsupported.|Document.startViewTransition",
    "Shared element|An identifiable object moves between two layouts to keep context.|Expand the same circular thumbnail into the detail view while preserving its identity.|Motion layoutId",
    "Clip-path reveal|A changing boundary uncovers an intact layer.|Open a circle from the center to reveal the next poster. Keep the artwork at full size.|CSS clip-path",
    "Shape morphing|One outline continuously becomes another.|Morph the rounded square into a four-point star during the scene change.|SVG path interpolation",
    "FLIP|First, Last, Invert, Play animates layout changes from old bounds to new.|Reorder three tiles on selection. Animate from their previous positions after updating layout.|GSAP Flip",
    "Page wipe|A traveling cover conceals a change of scene.|Sweep a black curtain across the screen. Swap the page behind it and continue in the same direction.|CSS translate",
  ],
  Layout: [
    "Bento grid|Cards of several sizes form a tightly aligned modular grid.|Give the main feature a tall tile and stack two smaller features beside it. Align the gutters.|CSS Grid spans",
    "Masonry|Items of different heights pack into columns without shared rows.|Arrange portrait and landscape work in compact columns. Preserve a sensible reading order.|CSS columns",
    "Card stack|Overlapping cards suggest a sequence with one item in focus.|Fan three project cards on hover to show there is more to explore.|CSS rotate + z-index",
    "Accordion|A heading expands to reveal its associated content in place.|Open the selected FAQ underneath its label. Keep the other questions easy to reach.|HTML details",
    "Glassmorphism|A translucent panel blurs what passes behind it.|Place frosted glass over the moving circles. Give the panel a thin light rim and an opaque fallback.|CSS backdrop-filter",
    "Mesh gradient|Overlapping fields of color blend into an organic surface.|Drift three soft color fields across the background of the launch panel.|Layered radial gradients",
  ],
  Motion: [
    "Stagger|Each item starts the same action a little later than the last.|Raise the bars in a left-to-right wave with a short delay between neighbors.|animation-delay",
    "Easing|The rate of change varies across an animation.|Race a linear dot against one that slows near its destination. Give them the same duration.|cubic-bezier",
    "Spring physics|Stiffness and damping control how a displaced object settles.|Let the badge overshoot the target once and settle quickly like a damped spring.|Motion useSpring",
    "Motion path|An element follows a defined curve.|Guide a dot around an elliptical track. Keep its speed consistent along the path.|CSS offset-path",
    "Particle system|Many small independently animated points form a larger effect.|Scatter the points out from the center like sparks, then fade them as they travel.|Canvas 2D",
    "Orbit animation|Objects revolve around a common center.|Orbit two satellites around the logo at different speeds. Keep the logo stationary.|CSS transform-origin",
  ],
  "Scroll scenes": [
    "Sticky card stacking|Successive panels cover earlier ones that stay pinned beneath them.|Stack the project covers on scroll. Leave each previous title visible as a tab.|Sticky offsets",
    "Camera choreography|Scroll position directs a virtual camera through a scene.|Fly through the open frames as the visitor scrolls. Slow down at each chapter.|Three.js camera + scroll",
    "Velocity distortion|The speed and direction of scrolling control a temporary deformation.|Skew the poster further during fast scrolling. Straighten it as soon as scrolling stops.|ScrollTrigger.getVelocity",
    "Layout morphing|A layout flows between arrangements as its proportions change.|Stretch the selected grid column and compress its neighbor without hiding either.|grid-template-columns",
    "Cursor image reveal|A preview follows the pointer over a text link.|Show the landscape next to the hovered project name. Provide the same preview on focus.|Pointer Events",
    "Infinite canvas|A draggable surface repeats or loads content beyond every edge.|Let visitors pan the poster wall in both directions. Wrap the sequence seamlessly.|Modulo coordinates",
  ],
  Texture: [
    "ASCII rendering|Characters represent the shading of a scene. Shape-aware renderers also match edge direction.|Render a rotating ring in text. Use angled glyphs for the contours and denser marks in shadow.|Glyph atlas",
    "Halftone|Dots of varying sizes simulate a continuous tone in print.|Shade a sphere with large dots in the shadows and tiny ones in the highlights.|Canvas dot screen",
    "Dithering|A pattern of limited colors suggests intermediate shades.|Reduce the gradient to black and cream using an ordered pixel threshold.|Bayer matrix",
    "Flowmap distortion|A field of directional offsets bends a texture like flowing liquid.|Push the stripes away from the pointer and let the ripples fade behind it.|Displacement field",
    "UV distortion|Changing texture coordinates changes where samples appear on a surface.|Warp a checkerboard with a slow sine wave during the shader reveal.|GLSL texture coordinates",
    "Reaction-diffusion|Two substances react and spread at different rates to form organic spots and stripes.|Grow a branching pattern from small seeds behind the chapter heading.|Gray-Scott model",
  ],
  Style: [
    "Sumi-e ink wash|Brush marks, diluted ink and empty paper suggest a subject with few strokes.|Pair a broken ink circle with one small red seal and a restrained serif title.|Textured strokes",
    "Swiss grid|Type and images align to consistent modular columns and a clear hierarchy.|Align the headline and folio to a strict six-column grid. Use one red accent.|CSS Grid",
    "Oversized display type|Large letterforms become the main graphic element.|Fill the poster edge to edge with one short word. Let it scale with the container.|CSS clamp",
    "Asymmetric layout|Unequal masses balance each other across the composition.|Offset one large disc with a smaller square near the opposite corner.|Grid placement",
    "Negative space|Deliberate emptiness isolates the focus and gives the eye a pause.|Leave most of the launch frame open around a single small product mark.|Whitespace",
    "Neo-brutalism|Heavy outlines, flat color and hard shadows make controls feel physical.|Use a thick black keyline and a solid offset shadow that compresses on press.|box-shadow",
  ],
  Composition: [
    "Monochrome|One hue varies in lightness to create hierarchy.|Build the cover from overlapping blue shapes, from pale sky to midnight.|CSS color-mix",
    "Paper grain|Fine random texture suggests the fibers of a printed surface.|Add faint grain to the print-inspired artwork while keeping text sharp.|Noise texture",
    "Digital exhibition|A collection is arranged as a space visitors can explore.|Stage three framed works in a virtual room with a clear route between them.|Perspective projection",
    "Interactive editorial|A reader can manipulate a visual to investigate a written point.|Let the reader compare two landscape treatments by moving the dividing line.|Range input",
    "Cinematic product story|A sequence of shots introduces a product through details and wider views.|Begin close to the lens, then pull out to reveal the whole assembly.|Keyframed camera",
    "Spatial UI|Interface elements occupy distinct planes in a scene.|Float two panels in front of a tilted grid so their depth is clear.|CSS preserve-3d",
  ],
  Interface: [
    "Floating control island|A compact toolbar sits above the content it controls.|Center a floating playback strip just above the bottom edge of the artwork.|Absolute positioning",
    "Progressive disclosure|Secondary information appears only when the user needs it.|Reveal the technical specs when the visitor requests details. Keep the main label visible.|Disclosure button",
    "Contextual HUD|A heads-up display shows information about the current focus over a scene.|Track the target with crosshairs and update its coordinates as the pointer moves.|Canvas overlay",
    "Technical blueprint|Measured lines and construction guides explain structure.|Draw a component in white on a blue grid. Add its diameter and center axes.|SVG dimension lines",
    "Exploded view|Parts separate along an axis to show how an assembly fits together.|Separate the waveguide into plates as the reader scrolls. Keep their centers aligned.|Layer translation",
    "Annotated 3D diagram|Leader lines connect labels to features on a three-dimensional model.|Anchor the rim label to the upper disc as it moves. Keep the label horizontal.|Screen projection",
  ],
  Foundations: [
    "Creative development|Code generates a visual idea or behavior as part of the design process.|Generate a rosette from repeated ellipses and let visitors change its twist.|Canvas transforms",
    "Immersive web experience|A scene surrounds the visitor and reacts to navigation.|Move through a field of stars with an escape route to the index.|Perspective projection",
    "Interaction design|Controls communicate what actions are possible and how the system responds.|Make the switch slide to its new position and label both states clearly.|Switch state",
    "Motion design|Timing, spacing and direction guide attention through a change.|Scale a small signal into a ring to direct attention to the center.|Keyframes",
    "Inertia|A moving object coasts after release and gradually slows down.|Let the disc keep moving after a flick. Slow it with friction and stop at the edges.|Velocity decay",
    "WebGL scene transition|A GPU shader blends two scenes by varying the mix across the frame.|Dissolve from the striped scene to the dotted scene with a noisy advancing edge.|Fragment shader",
  ],
  Shaders: [
    "Fluted glass|Repeated vertical ridges refract the image behind a surface into narrow strips.|Slide a ribbed glass panel over the product photo. Preserve one clear edge for comparison.|Paper Shaders Fluted Glass",
    "Metaballs|Soft fields merge into a continuous outline when their centers approach.|Bring three liquid forms together into a single mark, then separate them.|Scalar field threshold",
    "Chromatic aberration|Color channels shift slightly apart to imitate an optical fringe.|Offset the red and blue channels briefly as the title arrives. Restore crisp edges at rest.|ChromaticAberrationEffect",
    "God rays|Shafts of light appear to stream from a partly obscured source.|Let light fan out through gaps in the canopy. Keep it behind the headline.|GodRaysEffect",
    "Bloom|Bright details spill a soft halo onto nearby darker areas.|Give only the brightest arc a faint bloom. Keep shadows and labels crisp.|UnrealBloomPass",
    "Lens distortion|Straight lines bow around the optical center of a virtual lens.|Bulge the grid beneath the pointer like a magnifying lens. Leave the outer edges fixed.|Radial UV mapping",
  ],
  "Creative direction": [
    "Iridescent materials|Thin-film interference makes a surface shift color with the viewing angle.|Light a metallic ribbon against a dark backdrop. Let it shift from petrol blue to violet and copper as the camera moves.|Fresnel + thin-film shading",
    "Contour map|Lines of equal height reveal the shape of an underlying surface.|Draw tightly spaced contour lines where the terrain is steep. Move the field slowly under a fixed map grid.|Noise field + isolines",
    "Light caustics|A curved transparent surface focuses light into bright, moving strands.|Project a rippling network of light across the product plinth. Let dragging steer the virtual light.|Voronoi shader approximation",
    "Risograph overprint|Two translucent ink layers mix where their shapes overlap. Slight offsets suggest imperfect registration.|Print a chartreuse circle over a navy stripe. Animate the registration by a few pixels and keep the paper texture fixed.|Multiply blend + halftone",
    "Op art|Repeating forms create an optical sense of vibration, depth or motion.|Use nested bands that bend around a moving point. Keep the resting image low-frequency and avoid flashing.|Warped sine bands",
    "Slit-scan|Thin strips sampled at different times assemble into one distorted image.|Sweep across a moving colored disc and delay successive strips so its path stays visible.|Time-offset sampling",
  ],
  "Studio techniques": [
    "Seam transition|The boundary between two sections becomes the transition itself.|Let the dark hero crumble into square tiles along its lower edge as the page scrolls into the next section.|Scroll progress + a threshold mask",
    "Elastic grid scroll|Columns travel at different rates and ease back into alignment.|Let neighboring poster columns lag by different amounts, then align the baselines at the end of the section.|Per-column offset and damping",
    "Image trail|A moving pointer leaves a short-lived trail of whole images.|Drop a print every few pixels while moving through the gallery. Layer newer prints on top and fade the older ones.|Pointer history + lifetime",
    "Gooey navigation|Moving shapes merge and separate like drops of liquid.|Pull a soft drop out of the selected navigation pill. Keep labels crisp and still above it.|Blur + alpha threshold",
    "3D carousel|Panels sit around a virtual axis and come forward as it turns.|Rotate five posters around a ring. Bring the selected poster forward and add previous and next controls.|Perspective + depth sorting",
    "Glass shatter transition|A pane breaks into fragments to reveal a new frame underneath.|Fracture the outgoing poster, then drift the glass shards aside to expose the next one. Offer a fade for reduced motion.|Triangle mesh + stagger",
  ],
};
const terms = Object.entries(chapters).flatMap(([category, rows], c) =>
  rows.map((row, i) => {
    const [name, meaning, brief, tech] = row.split("|");
    return { category, name, meaning, brief, tech, id: c * 6 + i };
  }),
);
const projects = [
  [
    "WaveG",
    "Pin the waveguide at the center of a blueprint grid. As the visitor scrolls, trace the field lines first, then separate the plates along their shared axis. Connect each annotation to its plate. End with the assembled object and a link to the dimensions. Provide a labeled still for reduced motion.",
  ],
  [
    "Vault",
    "Open the chamber into a grid of files. Keep each file tile visible as it expands to show a preview. Reveal metadata on request. Closing a preview should return focus to the original tile. Use sample filenames throughout the demo.",
  ],
  [
    "Stride",
    "Show a companion growing through three milestones. Change its posture when a goal is reached, then settle it with a short spring. Keep a written progress value beside it. Replace the bounce with an immediate pose change for reduced motion.",
  ],
];
