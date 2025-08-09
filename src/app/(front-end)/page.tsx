import LandingPage from "@/features/landing-page";
import payload from "../(payload)/local-api";

export default async function Home() {

  const { docs: skills } = await payload.find({
    collection: 'skills',
  })
  const { docs: certificates } = await payload.find({
    collection: 'certificates',
  })

  const { docs: experiences } = await payload.find({
    collection: 'experiences',
    sort: '-startDate',
  })

  const { docs: educations } = await payload.find({
    collection: 'educations',
    sort: '-startDate',
  })

  const { docs: projects } = await payload.find({
    collection: 'projects',
    sort: '-startDate',
  })
  const { docs: products } = await payload.find({
    collection: 'products',
    sort: '-startDate',
  })

  const { docs: posts } = await payload.find({
    collection: 'posts',
    sort: '-startDate',
  })

  const profile = await payload.findGlobal({
    slug: 'profile',
    depth: 0,
  });

  return (
    <LandingPage
      skills={skills}
      certificates={certificates}
      experiences={experiences}
      educations={educations}
      profile={profile}
      projects={projects}
      products={products}
      posts={posts}
    />
  );
}
