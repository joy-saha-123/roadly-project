type TeamMember = {
  name: string;
  role: string;
  image: string;
  facebook: string;
  linkedin: string;
};

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Ronald Richards",
    role: "ASST. ENGINEER",
    image: "/team/team1.png",
    facebook: "#facebook-ronald",
    linkedin: "#linkedin-ronald",
  },
  {
    name: "Saifur Rahman",
    role: "ASST. ENGINEER",
    image: "/team/team2.png",
    facebook: "#facebook-saifur",
    linkedin: "#linkedin-saifur",
  },
  {
    name: "Al-Amin Hossen",
    role: "ASST. ENGINEER",
    image: "/team/team3.png",
    facebook: "#facebook-alamin",
    linkedin: "#linkedin-alamin",
  },
  {
    name: "Apurbo Islam",
    role: "ASST. ENGINEER",
    image: "/team/team4.png",
    facebook: "#facebook-apurbo",
    linkedin: "#linkedin-apurbo",
  },
];

export default function Team() {
  return (
    <section
      id="team"
      className="w-full scroll-mt-28 overflow-x-clip bg-[#F4F6F9] px-4 py-14 text-[#0B192C] sm:px-6 sm:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#E53922] uppercase shadow-xs">
            <span className="h-px w-4 bg-[#E53922]" />
            OUR TEAM
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0B192C] sm:text-4xl lg:text-[42px]">
            Expert Team Member
          </h2>
        </div>

        {/* 4-Column Team Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              className="group relative min-w-0 overflow-hidden bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              {/* Angled White Accent Edge on Right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 z-10 h-44 w-8 bg-white sm:w-10"
                style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
              />

              {/* Portrait */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B192C] sm:aspect-auto sm:h-64">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                />
              </div>

              {/* Info & Social Bar */}
              <div className="px-4 py-5 sm:px-5">
                <h3 className="truncate text-lg font-bold text-[#0B192C]">
                  {member.name}
                </h3>
                <p className="mt-1 text-[11px] font-medium tracking-[0.1em] text-[#64748B] uppercase">
                  {member.role}
                </p>

                <ul className="team-socail mt-4 flex items-center gap-2.5">
                  <li className="mr-1 flex items-center" aria-hidden="true">
                    <img
                      src="/team/red-line.png"
                      alt=""
                      className="h-0.5 w-10 object-contain"
                    />
                  </li>

                  <li>
                    <a
                      href={member.facebook}
                      aria-label={`${member.name} Facebook`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1F3F6] text-xs font-bold text-[#4B5563] transition hover:bg-[#E53922] hover:text-white"
                    >
                      <img
                        src="/team/team-facebook.png"
                        alt="Facebook"
                        className="h-3.5 w-3.5 object-contain"
                      />
                    </a>
                  </li>

                  <li>
                    <a
                      href={member.linkedin}
                      aria-label={`${member.name} LinkedIn`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1F3F6] text-xs font-bold text-[#4B5563] transition hover:bg-[#E53922] hover:text-white"
                    >
                      <img
                        src="/team/team-lnk.png"
                        alt="LinkedIn"
                        className="h-3.5 w-3.5 object-contain"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}