import EditFlowClient from './EditFlowClient'

interface PageWrapperProps {
  params: { flowId: string }
}

export default async function PageWrapper({ params }: PageWrapperProps) {
  const { flowId } = await params
  return <EditFlowClient flowId={flowId} />
}
