import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Profile } from '@/types/content';
import React from 'react'
import Markdown from '@/components/markdown'

export default function AboutMe({ profile }: { profile: Profile }) {

    return (
        <Card>
            <CardHeader>
                <CardTitle>About Me</CardTitle>
            </CardHeader>
            <CardContent>
                <Markdown html={profile.bio} className="text-gray-600 dark:text-gray-300" />
            </CardContent>
        </Card>
    )
}
