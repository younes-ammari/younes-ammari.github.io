import payload from '@/app/(payload)/local-api'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'
// import Button from './button'
// import { blogPosts as posts } from '@/data/posts'

export default async function Technology() {

    const { docs: tools } = await payload.find({
        collection: 'tools',
    })

    // async function createposts() {
    //     "use server"
    //     posts.map(async (project) => {
    //         await payload.create({
    //             collection: 'posts',
    //             data: {
    //                 title: project.title,
    //                 description: project.description,
    //                 publishedDate: new Date().toLocaleDateString()
    //             },
    //         })
    //     })
    // }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Tools & Technologies</CardTitle>
            </CardHeader>
            {/* <Button
                handleClick={createposts}
                className="bg-blue-500 text-white px-4 py-2 rounded-md mb-4">
                Create posts
            </Button> */}
            <CardContent>
                <div className="flex flex-wrap gap-2">
                    {tools?.map((tool) => (
                        <Badge key={tool.id} variant="secondary" className="rounded-md">{tool.name}</Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
