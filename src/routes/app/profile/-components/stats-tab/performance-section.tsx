import OperationProgress from './operation-progress'

const PerformanceSection = () => {
  return (
    <div className="mt-5 sm:mt-6 bg-card border border-border rounded-lg lg:rounded-2xl p-3 sm:p-4 lg:p-6">
      <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4">
        Performance by Operation
      </h3>
      <div className="space-y-3 sm:space-y-4">
        <OperationProgress operation="Addition" accuracy={92} games={45} />
        <OperationProgress operation="Subtraction" accuracy={88} games={38} />
        <OperationProgress
          operation="Multiplication"
          accuracy={85}
          games={52}
        />
        <OperationProgress operation="Division" accuracy={79} games={28} />
      </div>
    </div>
  )
}

export default PerformanceSection
