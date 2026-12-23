import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { upperCaseFirstLetter } from '@/lib/utils'
import { ChevronRight, Code, Eye } from 'lucide-react'
import Image from 'next/image'
import { Project } from '@/types/content'
import React from 'react'
import Markdown from '@/components/markdown'


type ProjectsSectionProps = {
    categories: string[]; // Add categories prop
    projectFilter: string; // Add projectFilter prop
    activeFilter: string; // Add activeFilter prop
    onFilter: (category: string) => void; // Add onFilter prop
    onViewMore: () => void; // Add onViewMore prop
    projects:Project[];
}

export default function ProjectsSection({
    categories,
    projectFilter,
    activeFilter,
    onFilter,
    onViewMore,
    projects,
}: ProjectsSectionProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Projects</CardTitle>
                <div className="flex flex-wrap gap-2 justify-start mt-2 ">
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={projectFilter === category ? "default" : "outline"}
                            onClick={() => onFilter(category)}
                            size="sm"
                        >
                            {upperCaseFirstLetter(category)}
                        </Button>
                    ))}
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4">
                    {projects
                        .filter(project => projectFilter === 'All' || project.category?.toLocaleLowerCase() === projectFilter)
                        .slice(0, activeFilter === 'All' ? 3 : undefined)
                        .map((project, index) => (
                            <Card key={index}>
                                <CardContent className="p-4">
                                    <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-4 space-y-4 md:space-y-0">
                                        {/* Image */}
                                        {project.image && (
                                            <div className="relative h-40 w-full md:w-5/12">
                                                <Image
                                                    unoptimized
                                                    width={700}  // This will act as the aspect ratio reference
                                                    height={700}
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="rounded-lg w-full h-full object-cover"
                                                />
                                            </div>
                                        )}

                                        {/* Title, Description, and Buttons */}
                                        <div className="flex-1 text-center md:text-left">
                                            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                                            <Markdown html={project.description} className="text-gray-600 dark:text-gray-300 mb-2" />
                                            <div className="flex justify-center md:justify-start items-center space-x-2">
                                                {project.demoLink && (
                                                    <Button size="sm" onClick={() => window.open(project.demoLink!, '_blank')}>
                                                        <Eye className="mr-2 h-4 w-4" /> View
                                                    </Button>
                                                )}
                                                {project.repositoryLink && (
                                                    <Button size="sm" variant="outline" onClick={() => window.open(project.repositoryLink!, '_blank')}>
                                                        <Code className="mr-2 h-4 w-4" /> Source
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                </div>
            </CardContent>
            {activeFilter === 'All' && <CardFooter>
                <Button onClick={onViewMore} variant="outline" className="w-full">
                    View More Projects <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            </CardFooter>}
        </Card>
    )
}
