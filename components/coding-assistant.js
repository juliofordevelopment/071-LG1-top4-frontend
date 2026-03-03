import styles from '../styles/coding-assistant.module.css'
import { useState } from 'react'

export default function CodingAssistant() {
  // --- State ---
  const [question, setQuestion] = useState('')     // What the user types
  const [result, setResult] = useState(null)       // The response from the backend
  const [loading, setLoading] = useState(false)    // Are we waiting for a response?

  // --- Send the request to the backend ---
  async function handleGenerate() {
    if (question.trim().length === 0) return  // Don't send empty requests

    setLoading(true)    // Show loading message
    setResult(null)     // Clear previous result

    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/coding/generate', {
      method: 'POST',
      body: JSON.stringify({ question: question }),
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (res.ok) {
      const data = await res.json()
      setResult(data)
    }

    setLoading(false)   // Hide loading message
  }

  // --- Handle Enter key ---
  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleGenerate()
    }
  }

  // --- Render ---
  return (
    <div className={styles.container}>

      {/* Input Section */}
      <div className={styles.inputSection}>
        <textarea
          className={styles.textarea}
          placeholder="Describe what Python code you need..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={3}
        />
        <button
          className={styles.generateBtn}
          onClick={handleGenerate}
          disabled={loading || question.trim().length === 0}
        >
          {loading ? 'Generating...' : 'Generate Code'}
        </button>
      </div>

      {/* Loading Message */}
      {loading && (
        <div className={styles.loading}>
          The AI is generating and testing the code... This may take a few seconds.
        </div>
      )}

      {/* Results Section */}
      {result && (
        <div className={styles.results}>

          {/* Status Bar */}
          <div className={result.success ? styles.statusSuccess : styles.statusError}>
            {result.success ? 'Code executed successfully!' : 'Code failed after max retries.'}
            <span className={styles.attempts}>
              {result.iterations === 1
                ? ' (1 attempt)'
                : ` (${result.iterations} attempts)`
              }
            </span>
          </div>

          {/* Generated Code */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Generated Code</h3>
            <pre className={styles.codeBlock}>
              <code>{result.code}</code>
            </pre>
          </div>

          {/* Output */}
          {result.output && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Output</h3>
              <pre className={styles.outputBlock}>
                {result.output}
              </pre>
            </div>
          )}

        </div>
      )}

    </div>
  )
}
