"use client"

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from 'next/image'
import { ChevronRight, Check, } from 'lucide-react'

import { filterButtons, } from '@/data/general'
import EducationSection from './sections/education'
import AboutMe from './sections/about-me'
import WorkExperience from './sections/work-experience'
import ProjectsSection from './sections/projects'
import { getUniqueCategories, upperCaseFirstLetter } from '@/lib/utils'
import Markdown from '@/components/markdown'
import FilterButtonsNav from '@/components/FilterButtonsNav'
import { Certificate, Education, Experience, Post, Product, Profile, Project, Skill } from '@/types/content'

// const placeholderImage = "/assets/images/placeholder.jpg";


export interface LandingPageProps {
  awards?: React.ReactNode;
  calendly?: React.ReactNode;
  technology?: React.ReactNode;
  skills: Skill[];
  certificates: Certificate[];
  experiences: Experience[];
  educations: Education[];
  profile: Profile;
  projects: Project[];
  products: Product[];
  posts: Post[];
}

export default function LandingPage({
  skills,
  certificates: certifications,
  experiences,
  educations,
  profile,
  projects,
  products,
  posts
}: LandingPageProps) {
  // const { theme } = useTheme()
  // const darkMode = theme == "dark"
  const [activeFilter, setActiveFilter] = useState('All')
  const [projectFilter, setProjectFilter] = useState('All')
  const [productFilter, setProductFilter] = useState('All')
  const [skillFilter, setSkillFilter] = useState('All')
  const [certFilter, setCertFilter] = useState('All')

  // Dynamic categories
  const projectCategories = getUniqueCategories(projects, 'category');
  const productCategories = getUniqueCategories(products, 'category');
  const skillCategories = getUniqueCategories(skills, 'type');
  const certCategories = getUniqueCategories(certifications, 'type');



  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const viewMoreHandler = (filter: string) => {
    setActiveFilter(filter)
    scrollToTop()
  }


  return (
    <div className="md:col-span-2 space-y-6" >
      <FilterButtonsNav
        filterButtons={filterButtons}
        setActiveFilter={setActiveFilter}
        activeFilter={activeFilter}
      />

      {
        activeFilter === 'All' &&
        <>
          <AboutMe profile={profile} />
          <EducationSection educations={educations} />
        </>
      }
      {
        (activeFilter === 'All' || activeFilter === 'experience') && (
          <WorkExperience experiences={experiences} />
        )
      }

      {
        (activeFilter === 'All' || activeFilter === 'projects') && (
          <ProjectsSection
            categories={projectCategories}
            projectFilter={projectFilter}
            activeFilter={activeFilter}
            onFilter={(category) => setProjectFilter(category)}
            onViewMore={() => viewMoreHandler("projects")}
            projects={projects}
          />

        )
      }

      {
        (activeFilter === 'All' || activeFilter === 'blog') && (
          <Card>
            <CardHeader>
              <CardTitle>Blog Posts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {posts
                  .slice(0, activeFilter === 'All' ? 3 : undefined)
                  .map((post, index) => (
                    <Card key={index} style={{ cursor: 'pointer' }}>
                      {post.image && (
                        <Image unoptimized
                          src={post.image}
                          alt={post.title}
                          width={400}
                          height={200}
                          className="w-full h-48 object-cover"
                        />
                      )}
                      <CardContent
                        className="p-4">
                        <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                        <Markdown html={post.description} className="text-gray-600 dark:text-gray-300" />
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </CardContent>
            {activeFilter === 'All' && <CardFooter>
              <Button onClick={() => viewMoreHandler("blog")} variant="outline" className="w-full">
                View More Blog Posts <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>}
          </Card>
        )
      }

      {
        (activeFilter === 'All' || activeFilter === 'products') && (
          <Card>
            <CardHeader>
              <CardTitle>Products</CardTitle>
              <div className="flex flex-wrap gap-2 justify-start mt-2 ">
                {productCategories.map((category) => (
                  <Button
                    key={category}
                    variant={productFilter === category ? "default" : "outline"}
                    onClick={() => setProductFilter(category)}
                    size="sm"
                  >
                    {upperCaseFirstLetter(category)}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {products
                  .filter(product => productFilter === 'All' || product.category?.toLowerCase() === productFilter)
                  .slice(0, activeFilter === 'All' ? 3 : undefined)
                  .map((product, index) => (
                    <Card
                      style={{ cursor: 'pointer' }}
                      key={index}
                      onClick={() => product.link ? window.open(product.link, '_blank') : null}
                    >
                      <CardContent className="p-4">
                        <div className="flex flex-col md:flex-row items-center md:space-x-4 space-y-4 md:space-y-0">
                          {/* Image */}
                          {product.image && <div className="relative h-40 w-full md:w-5/12">
                            <Image
                              unoptimized
                              width={700}  // This will act as the aspect ratio reference
                              height={700}
                              src={product.image}
                              alt={product.title}
                              className="rounded-lg w-full h-full object-cover"
                            />
                          </div>}
                          {/* Title and Description */}
                          <div className="flex-1 text-center md:text-left">
                            <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                            <Markdown html={product.description} />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </CardContent>

            {activeFilter === 'All' && <CardFooter>
              <Button onClick={() => viewMoreHandler("products")} variant="outline" className="w-full">
                View More Products <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>}
          </Card>
        )
      }

      {
        (activeFilter === 'All' || activeFilter === 'certificats') && (
          <Card>
            <CardHeader>
              <CardTitle>Certifications & Courses</CardTitle>
              <div className="flex flex-wrap gap-2 justify-start mt-2 ">
                {certCategories.map((category) => (
                  <Button
                    key={category}
                    variant={certFilter === category ? "default" : "outline"}
                    onClick={() => setCertFilter(category)}
                    size="sm"
                  >
                    {upperCaseFirstLetter(category)}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {certifications
                  .filter(cert => certFilter === 'All' || cert.type === certFilter)
                  .map((cert) => (
                    <li key={cert.name} className="flex-1 flex flex-row items-start flex-wrap">
                      {/* Consistent Checkmark Size */}
                      <Check size={16} className="mt-2 mr-2 text-green-500 dark:text-green-400 flex-shrink-0" />
                      <span className='flex-1 whitespace-normal'>
                        {cert.name}
                        <span className="flex-1 whitespace-break-spaces text-gray-500 dark:text-gray-400">
                          {certFilter === 'All' && <Badge variant={"secondary"} className='ml-2 whitespace-break-spaces rounded-md'>{upperCaseFirstLetter(cert.type)}</Badge>}
                          <Badge variant={"outline"} className='whitespace-break-spaces rounded-md ml-2'>{cert.provider}</Badge>
                        </span>
                      </span>
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>
        )
      }

      {
        (activeFilter === 'All' || activeFilter === 'skills') && (
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
              <div className="flex flex-wrap gap-2 justify-start mt-2 ">
                {skillCategories.map((category) => (
                  <Button
                    key={category}
                    variant={skillFilter === category ? "default" : "outline"}
                    onClick={() => setSkillFilter(category)}
                    size="sm"
                  >
                    {upperCaseFirstLetter(category)}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skills
                  .filter(skill => skillFilter === 'All' || skill.type === skillFilter)
                  .map((skill) => (
                    <div key={skill.name} className="mb-4">
                      <div className="flex justify-between mb-1">
                        <span className="text-base font-medium">{skill.name}</span>
                        {/* <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{skill.level}%</span> */}
                      </div>
                      {/* <Progress value={skill.level / 100} color='pink' className="w-full h-2 rounded-md" >
                        <ProgressIndicator color='red' style={{ width: `${skill.level}%` }} />
                      </Progress> */}
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )
      }


      {/* {
        activeFilter === 'All' && (<Card>
          <CardHeader>
            <CardTitle>Github</CardTitle>
          </CardHeader>
          <CardContent>
            <Image
              src={`/assets/images/gh-${darkMode ? "dark" : "light"}.png`}
              alt="github"
              // layout="responsive" // Ensure the image maintains its aspect ratio
              width={100}  // This will act as the aspect ratio reference
              height={100} // This will act as the aspect ratio reference
              className="w-full h-auto rounded"
            />
          </CardContent>
        </Card>)
      } */}
    </div >
  )
}