interface TeamMember {
  name: string;
  image: string;
  ringColor: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  { name: "Eugene Cherniak", image: "/mashal-33f872c49bcda0de9f8885221576da31.jpg", ringColor: "#8a9a3a" },
  { name: "Carolina Cruz", image: "/gore-1f4172b427d8f9e235315a4bef0005ba.jpg", ringColor: "#5c1f3a" },
  { name: "Viktor Musiienko", image: "/sunami-267bb7f3aef30a93da28c53c9b1e360d.jpg", ringColor: "#0f4d33" },
];

// Cards overlap (each sits in front of the next), but each card's own
// content is padded clear of the card in front of it so avatars/names never
// get clipped: back-card padding must be >= CARD_WIDTH - CARD_OFFSET.
const CARD_WIDTH = 210;
const CARD_HEIGHT = 255;
const CARD_OFFSET = 150;
const AVATAR_SIZE = 108;
const AVATAR_IMAGE_SIZE = 98;
const FRONT_CARD_PADDING = 20;
const BACK_CARD_PADDING = 80;

// Each card behind the front one steps down in size: 100% / 95% / 89%.
const CARD_SCALE_STEPS = [1, 0.95, 0.89];
// Small per-card vertical nudge so the stack doesn't look perfectly flat.
const CARD_TOP_OFFSETS = [0, 16, 30];
// Per-card height: each card behind the front one gets shorter, and the
// bottom padding is trimmed to reach that shorter height.
const CARD_HEIGHTS = [CARD_HEIGHT, 230, 210];
const CARD_PADDING_BOTTOM = [28, 12, 0];

export default function CategoryTeamStack() {
  return (
    <div
      className="relative"
      style={{
        width: `${CARD_WIDTH + CARD_OFFSET * (TEAM_MEMBERS.length - 1)}px`,
        height: `${CARD_HEIGHT}px`,
        maxWidth: "100%",
        filter: "drop-shadow(0px 28px 38px rgba(66, 72, 0, 0.18))",
      }}
    >
      {TEAM_MEMBERS.map((member, index) => (
        <div
          key={member.name}
          className="absolute origin-top-left"
          style={{
            left: `${index * CARD_OFFSET}px`,
            top: `${CARD_TOP_OFFSETS[index]}px`,
            transform: `scale(${CARD_SCALE_STEPS[index]})`,
            zIndex: TEAM_MEMBERS.length - index,
          }}
        >
          <div
            className="flex flex-col items-center overflow-hidden rounded-[18px] bg-white pr-5 pt-7"
            style={{
              width: `${CARD_WIDTH}px`,
              height: `${CARD_HEIGHTS[index]}px`,
              paddingLeft: `${index === 0 ? FRONT_CARD_PADDING : BACK_CARD_PADDING}px`,
              paddingBottom: `${CARD_PADDING_BOTTOM[index]}px`,
            }}
          >
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: `${AVATAR_SIZE}px`,
                height: `${AVATAR_SIZE}px`,
                backgroundColor: member.ringColor,
              }}
            >
              <img
                src={member.image}
                alt={member.name}
                className="rounded-full object-cover"
                style={{ width: `${AVATAR_IMAGE_SIZE}px`, height: `${AVATAR_IMAGE_SIZE}px` }}
              />
            </div>

            <p className="mt-4 whitespace-nowrap text-center text-[18px] font-bold leading-tight text-[#222325]">
              {member.name}
            </p>

            <div className="mt-4 flex w-full flex-col items-center gap-2">
              <div className="h-1.5 w-[82%] rounded-full bg-[#e6e6e6]" />
              <div className="h-1.5 w-[55%] rounded-full bg-[#e6e6e6]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
