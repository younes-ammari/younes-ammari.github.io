"use client"

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from 'next/image'
import { ChevronRight, Check, } from 'lucide-react'

// Import data
import { projects } from '@/data/projects'
import { certifications, filterButtons, skills, } from '@/data/general'
import { blogPosts } from '@/data/posts'
import { products } from '@/data/products'
import EducationSection from './sections/education'
import AboutMe from './sections/about-me'
import WorkExperience from './sections/work-experience'
import ProjectsSection from './sections/projects'
import { Progress, ProgressIndicator } from '@radix-ui/react-progress'
import { useTheme } from 'next-themes'
import { getUniqueCategories } from '@/lib/utils'
import FilterButtonsNav from '@/components/FilterButtonsNav'

// const placeholderImage = "/assets/images/placeholder.jpg";


export default function LandingPage() {
  const { theme } = useTheme()
  const darkMode = theme == "dark"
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
          <AboutMe />
          <EducationSection />
        </>
      }
      {
        (activeFilter === 'All' || activeFilter === 'experience') && (
          <WorkExperience />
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
                {blogPosts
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
                      <CardContent onClick={() => { if (post.url) { window.open(post.url, '_blank') } }} className="p-4">
                        <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300">{post.description}</p>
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
                    {category}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {products
                  .filter(product => productFilter === 'All' || product.category === productFilter)
                  .slice(0, activeFilter === 'All' ? 3 : undefined)
                  .map((product, index) => (
                    <Card
                      style={{ cursor: 'pointer' }}
                      key={index}
                      onClick={() => window.open(product.url, '_blank')}
                    >
                      <CardContent className="p-4">
                        <div className="flex flex-col md:flex-row items-center md:space-x-4 space-y-4 md:space-y-0">
                          {/* Image */}
                          <div className="relative h-40 w-full md:w-5/12">
                            <Image
                              unoptimized
                              width={700}  // This will act as the aspect ratio reference
                              height={700}
                              src={product.image}
                              alt={product.title}
                              className="rounded-lg w-full h-full object-cover"
                            />
                          </div>
                          {/* Title and Description */}
                          <div className="flex-1 text-center md:text-left">
                            <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                            <p>{product.description}</p>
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
                    {category}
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
                          {certFilter === 'All' && <Badge variant={"secondary"} className='ml-2 whitespace-break-spaces rounded-md'>{cert.type}</Badge>}
                          <Badge variant={"outline"} className='whitespace-break-spaces rounded-md ml-2'>{cert.organization}</Badge>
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
                    {category}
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
                      <Progress value={skill.level / 100} color='pink' className="w-full h-2 rounded-md" >
                        <ProgressIndicator color='red' style={{ width: `${skill.level}%` }} />
                      </Progress>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )
      }


      {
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
      }
    </div >
  )
}