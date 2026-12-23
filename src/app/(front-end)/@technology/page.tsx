import getContent from '@/data/content'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Technology() {
    const content = getContent();
    return (
        <Card>
            <CardHeader>
                <CardTitle>Tools & Technologies</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2">
                    {content.tools.map((tool) => (
                        <Badge key={tool} variant="secondary" className="rounded-md">{tool}</Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
