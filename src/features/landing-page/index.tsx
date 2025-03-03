'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import CalendlyEmbed from "@/components/CalendlyEmbed"
import Image from 'next/image'
import { ChevronRight, Check, AwardIcon,  } from 'lucide-react'

// Import data
import { projects } from '@/data/projects'
import { awards, certifications, skills, tools } from '@/data/general'
import { blogPosts } from '@/data/posts'
import { products } from '@/data/products'
import EducationSection from './sections/education'
import AboutMe from './sections/about-me'
import WorkExperience from './sections/work-experience'
import ProjectsSection from './sections/projects'
import Header from './header'
import { Progress } from '@radix-ui/react-progress'

// const placeholderImage = "/assets/images/placeholder.jpg";



// Utility functions to get unique categories
const getUniqueCategories = (data: unknown[], key: string): string[] => {
  const categories = data.map((item: unknown) => item[key]);
  const uniqueCategories = Array.from(new Set(categories)); // Convert Set to Array
  // const shuffledCategories = uniqueCategories.sort(() => Math.random() - 0.5); // Shuffle categories randomly
  return ['All', ...uniqueCategories];
};

export default function LandingPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [projectFilter, setProjectFilter] = useState('All')
  const [productFilter, setProductFilter] = useState('All')
  const [skillFilter, setSkillFilter] = useState('All')
  const [certFilter, setCertFilter] = useState('All')
  const [awardFilter, setAwardFilter] = useState('All')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Dynamic categories
  const projectCategories = getUniqueCategories(projects, 'category');
  const productCategories = getUniqueCategories(products, 'category');
  const skillCategories = getUniqueCategories(skills, 'type');
  const certCategories = getUniqueCategories(certifications, 'type');
  const awardCategories = getUniqueCategories(awards, 'type');

  // calendly url
  const [, setCalendlyUrl] = useState('https://calendly.com/dev-younes-ammari/30min?hide_gdpr_banner=1&primary_color=000000')

  useEffect(() => {
    const newUrl = `https://calendly.com/dev-younes-ammari/30min?hide_gdpr_banner=1&primary_color=000000${darkMode ? "&background_color=000000&text_color=FFFFFF" : ""}`
    setCalendlyUrl(newUrl)
  }, [darkMode])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const viewMoreHandler = (filter: string) => {
    setActiveFilter(filter)
    scrollToTop()
  }

  const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled up to a certain distance
    useEffect(() => {
      const toggleVisibility = () => {
        if (window.scrollY > 300) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      };

      window.addEventListener("scroll", toggleVisibility);
      return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    // Scroll the page to the top
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

    return (
      isVisible && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 shadow-lg"
          variant="default" // Use shadcn button variants like "default", "outline", etc.
          size="icon" // Use the size prop for appropriate button size
        >
          ↑
        </Button>
      )
    );
  };


  const CalendlyEmbedCard = useCallback(() => {
    return (
      <CalendlyEmbed url={`https://calendly.com/dev-younes-ammari/30min?hide_gdpr_banner=1${darkMode ? "&primary_color=FFFFFF&background_color=030712&text_color=FFFFFF" : "&primary_color=000000"}`} />
    )
  }, [darkMode])

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen">
        <Header />

        {/* <FilterButtonsNav
              filterButtons={filterButtons}
              setActiveFilter={setActiveFilter}
              activeFilter={activeFilter}
            />
            <div className="flex space-x-2 overflow-x-auto pb-2 justify-center sm:justify-center">
              {filterButtons.map((button, index) => (
                  <Button
                    key={button.id}
                    variant={activeFilter === button.id ? "default" : "outline"}
                    onClick={() => setActiveFilter(button.id)}
                    size="sm"
                  >
                    {button.label}
                  </Button>
                ))}
            </div>
          </div>
        </header> */}


        <main className="max-w-6xl mx-auto px-4 py-4 pb-16 ">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Side */}
            <div className="md:col-span-2 space-y-6">
              {
                activeFilter === 'All' &&
                <>
                  <AboutMe />
                  <EducationSection />
                </>
              }
              {(activeFilter === 'All' || activeFilter === 'experience') && (
                <WorkExperience />
              )}

              {(activeFilter === 'All' || activeFilter === 'projects') && (
                <ProjectsSection
                  categories={projectCategories}
                  projectFilter={projectFilter}
                  activeFilter={activeFilter}
                  onFilter={(category) => setProjectFilter(category)}
                  onViewMore={() => viewMoreHandler("projects")}
                />

              )}

              {(activeFilter === 'All' || activeFilter === 'blog') && (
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
              )}

              {(activeFilter === 'All' || activeFilter === 'products') && (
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
                                <div className="relative w-full md:w-48 h-40">
                                  <Image
                                    unoptimized
                                    width={500}  // This will act as the aspect ratio reference
                                    height={500}
                                    src={product.image}
                                    alt={product.title}
                                    className="rounded-lg object-cover"
                                  />
                                </div>
                                {/* Title and Description */}
                                <div className="text-center md:text-left">
                                  <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                                  <p className="text-gray-600 dark:text-gray-300">{product.description}</p>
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
              )}

              {(activeFilter === 'All' || activeFilter === 'certificats') && (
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
                          <li key={cert.name} className="flex items-start">
                            {/* Consistent Checkmark Size */}
                            <Check size={16} className="mt-2 mr-2 text-green-500 dark:text-green-400 flex-shrink-0" />
                            <span>
                              {cert.name}
                              <span className="wrap text-gray-500 dark:text-gray-400">
                                {certFilter === 'All' && <Badge variant={"secondary"} className='ml-2 rounded-md'>{cert.type}</Badge>}
                                <Badge variant={"outline"} className='rounded-md ml-2'>{cert.organization}</Badge>
                                {/* ({cert.type})</span> - <span className="text-gray-500 dark:text-gray-400">{cert.organization} */}

                              </span>
                            </span>
                          </li>
                        ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {(activeFilter === 'All' || activeFilter === 'skills') && (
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
                              <span className="text-base font-medium text-gray-700 dark:text-gray-200">{skill.name}</span>
                              {/* <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{skill.level}%</span> */}
                            </div>
                            <Progress value={skill.level} className="w-full h-2 rounded-md" />
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              )}


              {activeFilter === 'All' && (<Card>
                <CardHeader>
                  <CardTitle>Github</CardTitle>
                </CardHeader>
                <CardContent>
                  <Image
                    unoptimized
                    src={`/assets/images/gh-${darkMode ? "dark" : "light"}.png`}
                    alt="github"
                    // layout="responsive" // Ensure the image maintains its aspect ratio
                    width={100}  // This will act as the aspect ratio reference
                    height={100} // This will act as the aspect ratio reference
                    className="w-full h-auto rounded"
                  />
                </CardContent>
              </Card>)}

            </div>

            {/* Right Side */}
            <div className="space-y-6">

              {/* <Card>
                <CardHeader>
                  <CardTitle>About Me</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    As a medical doctor with a passion for technology, I bridge the gap between healthcare and software development. My unique background allows me to create innovative solutions that address real-world medical challenges, improving patient care and streamlining healthcare processes.
                  </p>
                </CardContent>
              </Card> */}

              <Card>
                <CardHeader>
                  <CardTitle>Tools & Technologies</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {tools.map((tool) => (
                      <Badge key={tool} variant="secondary" className="rounded-md">{tool}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>


              {/* <Card>
                <CardHeader>
                  <CardTitle>Certifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {certifications.map((cert) => (
                      <li key={cert.name} className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                        </svg>
                        <span>{cert.name} - <span className="text-gray-500 dark:text-gray-400">{cert.organization}</span></span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card> */}



              <Card>
                <CardHeader>
                  <CardTitle>Awards</CardTitle>
                  <div className="flex space-x-2 mt-2">
                    {awardCategories.map((category) => (
                      <Button
                        key={category}
                        variant={awardFilter === category ? "default" : "outline"}
                        onClick={() => setAwardFilter(category)}
                        size="sm"
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3">
                    {/* <ul className="space-y-2 grid "> */}
                    {awards
                      .filter(award => awardFilter === 'All' || award.type === awardFilter)
                      .map((award, index) => (
                        <div key={index} className="mb-10 ml-6">
                          <span className="absolute flex items-center p-1 justify-center w-6 h-6 rounded-full -left-3 ring-2 ring-red-400 bg-red-200">
                            <AwardIcon />
                          </span>
                          <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                            {award.name}
                          </h3>
                          <div>
                            {/* <Badge className="rounded-md" variant={"outline"}>{award.period}</Badge> */}
                            {/* <span>{award.period}</span> */}
                          </div>
                          <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{award.period}</time>
                          {awardFilter === 'All' && (
                            <Badge className="px-2 mr-2 rounded-md" variant={award.type === "National" ? "secondary" : "default"}>
                              {award.type}
                            </Badge>
                          )}
                          {index === 0 && awardFilter === 'All' && <Badge variant={"default"} className="px-2 rounded-md">Latest</Badge>}
                        </div>
                        // <li key={award.name} className="flex items-start">
                        //   <svg className="mt-2 w-4 h-4 mr-2 text-yellow-500 dark:text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        //     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371.26.951.95l-3.293 1.07a1 1 0 000 1.902l3.293 1.07c.41.138.55.57.5.951h-3.462a1 1 0 00-.951.95l-1.07 3.292c-.299.921-.901.921-1.199 0l-1.07-3.292a1 1 0 00-.951-.69h-3.462c-.969 0-1.371-.26-.951-.95l3.293-1.07a1 1 0 000-1.902l-3.293-1.07c-.41-.138-.55-.57-.5-.951h3.462a1 1 0 00.951-.95l1.07-3.292c.299-.921.901-.921 1.199 0z" />
                        //   </svg>
                        //   <span>{award.name}
                        //     {awardFilter === 'All' && <Badge className="ml-1 px-2 rounded-md" variant={award.type === "National" ? "secondary" : "default"} >
                        //       {award.type}
                        //     </Badge>}
                        //   </span>
                        // </li>
                      ))}
                    {/* </ul> */}
                  </div>
                </CardContent>
              </Card>

              <Card id='book_meeting' style={{ overflow: "hidden" }}>
                {/* <CardHeader>
                    <CardTitle>Book a meeting</CardTitle>
                  </CardHeader> */}
                {/* <CardContent> */}
                <CalendlyEmbedCard />
                {/* </CardContent> */}
              </Card>
              {/* <Button className="w-full">
                  <Calendar className="mr-2 h-4 w-4" /> Book a Consultation
                </Button> */}
            </div>
          </div>
          <ScrollToTopButton />
        </main>
      </div >
    </div >
  )
}