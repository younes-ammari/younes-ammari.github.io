"use client";
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

import { getUniqueCategories, upperCaseFirstLetter } from '@/lib/utils'
import { AwardIcon } from 'lucide-react'
import React, { useState } from 'react'
import { Award } from '@/types/content'

export default function RenderAwards({
    awards
}: {
    awards: Award[]
}) {

    const [awardFilter, setAwardFilter] = useState('All')
    const awardCategories = getUniqueCategories(awards, 'level');
    return (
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
                            {upperCaseFirstLetter(category)}
                        </Button>
                    ))}
                </div>
            </CardHeader>
            <CardContent>
                <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3">
                    {awards
                        .filter(award => awardFilter === 'All' || award.level === awardFilter)
                        .map((award, index) => (
                            <div key={index} className="mb-10 ml-6">
                                <span className="absolute flex items-center p-1 justify-center w-6 h-6 rounded-full -left-3 ring-2 ring-blue-400 bg-blue-200 dark:ring-blue-600 dark:bg-blue-800">
                                    <AwardIcon className="text-blue-600 dark:text-blue-300" />
                                </span>
                                <h3 className="flex items-center mb-1 text-lg font-semibold">
                                    {award.name}
                                </h3>
                                <div>
                                </div>
                                {/* <time className="block mb-2 text-sm font-normal leading-none ">{award.period}</time> */}
                                {awardFilter === 'All' && (
                                    <Badge className="px-2 mr-2 rounded-md" variant={award.level === "national" ? "secondary" : "default"}>
                                        {award.level}
                                    </Badge>
                                )}
                                {index === 0 && awardFilter === 'All' && <Badge variant={"default"} className="px-2 rounded-md">Latest</Badge>}
                            </div>
                        ))}
                </div>
            </CardContent>
        </Card>
    )
}

