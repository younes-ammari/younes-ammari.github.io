import LandingPage from "@/features/landing-page";
import getContent from "@/data/content";

export default function Home() {
  const content = getContent();
  return (
    <LandingPage
      skills={content.skills}
      certificates={content.certificates}
      experiences={content.experiences}
      educations={content.educations}
      profile={content.profile}
      projects={content.projects}
      products={content.products}
      posts={content.posts}
    />
  );
}
