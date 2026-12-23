import getContent from '@/data/content'
import RenderAwards from './render-awards'

export default function AwardsPage() {
    const content = getContent();
    return <RenderAwards awards={content.awards} />
}
