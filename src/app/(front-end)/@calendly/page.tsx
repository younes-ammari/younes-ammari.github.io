import getContent from '@/data/content'
import RenderCalendly from './render-calendly'

export default function CalendlyPage() {
    const content = getContent();
    return <RenderCalendly url={content.links.calendly ?? ""} />
}
