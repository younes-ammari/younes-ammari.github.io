// import { awards } from '@/data/general'
import payload from '@/app/(payload)/local-api'
import RenderAwards from './render-awards'

export default async function AwardsPage() {
    const { docs: awards } = await payload.find({
        collection: 'awards',
    })

    return <RenderAwards awards={awards} />
}
