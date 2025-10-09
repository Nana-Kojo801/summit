import type { QuestionConfig, Question } from "@/types"

export function generateQuestions(config: QuestionConfig): Question[] {
  const {
    selectedOperations,
    questionCount,
    minNumber,
    maxNumber,
    sequenceType,
    sequenceLength,
    minSequenceLength,
    maxSequenceLength,
  } = config

  const questions: Question[] = []

  const getRandomNumber = (prev?: number): number => {
    let num: number
    do {
      num = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber
    } while (num === prev)
    return num
  }

  const getRandomOperation = (): string =>
    selectedOperations[Math.floor(Math.random() * selectedOperations.length)]

  for (let i = 0; i < questionCount; i++) {
    const currentLength =
      sequenceType === "fixed"
        ? sequenceLength
        : Math.floor(Math.random() * (maxSequenceLength - minSequenceLength + 1)) +
          minSequenceLength

    const sequence: { value: number; operation: string }[] = []
    let prevNum: number | undefined
    let currentValue: number | null = null

    for (let j = 0; j < currentLength; j++) {
      const operation = j === 0 ? "+" : getRandomOperation()
      let value = getRandomNumber(prevNum)

      // 🔹 Handle division to always yield whole numbers
      if (operation === "/") {
        if (j === 0) {
          // If it's the first, generate a base value that can divide later
          const divisor = getRandomNumber()
          const multiplier = getRandomNumber(1)
          value = divisor * multiplier
          currentValue = value
          sequence.push({ value, operation })
          prevNum = value
          continue
        } else {
          // Ensure divisibility
          let divisor = value
          let attempts = 0
          while (
            (divisor === 0 || (currentValue ?? 0) % divisor !== 0) &&
            attempts < 20
          ) {
            divisor = getRandomNumber(prevNum)
            attempts++
          }

          // Fallback: if still not divisible, adjust currentValue
          if ((currentValue ?? 0) % divisor !== 0) {
            currentValue = divisor * getRandomNumber(1)
          }

          value = divisor
        }
      }

      // 🔹 Apply the operation
      if (currentValue === null) {
        currentValue = value
      } else {
        switch (operation) {
          case "+":
            currentValue += value
            break
          case "-":
            currentValue -= value
            break
          case "x":
            currentValue *= value
            break
          case "/":
            currentValue /= value
            break
        }
      }

      sequence.push({ value, operation })
      prevNum = value
    }

    const answer = currentValue ?? 0

    // 🔹 Build display string (e.g., "8 ÷ 2 + 4")
    const display = sequence
      .map((item, idx) =>
        idx === 0 ? `${item.value}` : ` ${item.operation} ${item.value}`
      )
      .join("")

    questions.push({
      sequence,
      answer,
      display,
    })
  }

  return questions
}
