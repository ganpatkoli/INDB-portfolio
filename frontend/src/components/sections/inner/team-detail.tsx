import { Img } from "@/components/ui/img";
import type { TeamMember, TeamProfile } from "@/types/content";

interface TeamDetailProps {
  member: TeamMember;
  profile: TeamProfile;
}

export function TeamDetail({ member, profile }: TeamDetailProps) {
  return (
    <section className="p-tb-10" aria-label="Team member profile">
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <Img
              className="member-details-image"
              src={member.detailImage ?? member.image}
              alt={`Portrait of ${member.name}`}
              width={309}
              height={352}
              priority
              sizes="(min-width: 992px) 33vw, 100vw"
            />
          </div>
          <div className="col-lg-8">
            <h2>{member.name}</h2>
            <h6 role="presentation">{member.role}</h6>
            <div className="team-details-divider" />
            <p>{profile.bio}</p>
            <div className="member-contact-info">
              <div className="contact-details">
                <p>Contact Details</p>
                <p className="color-white margin-0">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </p>
                <p className="color-white margin-0">
                  <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}>
                    {profile.phone}
                  </a>
                </p>
              </div>
              <div className="contact-address">
                <p>Address</p>
                <p className="color-white margin-0">{profile.address}</p>
              </div>
            </div>
            <div className="member-social-link">
              <p>Social</p>
              <div className="member-details-social">
                {profile.socials.map((social) => (
                  <a
                    className="cs-btn"
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <p>{social.label}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
