import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { tools } from '@/data/general'
import React from 'react'

export default function Technology() {
    return (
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
    )
}
