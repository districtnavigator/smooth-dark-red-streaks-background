import { useState } from 'react'
import { AnimatedBackground } from './components/AnimatedBackground'
import { Button } from './components/ui/button'
import { Card } from './components/ui/card'
import { Label } from './components/ui/label'
import { Slider } from './components/ui/slider'
import { Copy, ArrowsClockwise } from '@phosphor-icons/react'
import { toast } from 'sonner'

const loremWords = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation',
  'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo', 'consequat',
  'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate', 'velit', 'esse',
  'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat',
  'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia', 'deserunt',
  'mollit', 'anim', 'id', 'est', 'laborum'
]

function generateSentence(): string {
  const length = 8 + Math.floor(Math.random() * 10)
  const words: string[] = []
  
  for (let i = 0; i < length; i++) {
    words.push(loremWords[Math.floor(Math.random() * loremWords.length)])
  }
  
  const sentence = words.join(' ')
  return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.'
}

function generateParagraph(): string {
  const sentenceCount = 3 + Math.floor(Math.random() * 4)
  const sentences: string[] = []
  
  for (let i = 0; i < sentenceCount; i++) {
    sentences.push(generateSentence())
  }
  
  return sentences.join(' ')
}

function App() {
  const [paragraphCount, setParagraphCount] = useState(3)
  const [generatedText, setGeneratedText] = useState('')

  const handleGenerate = () => {
    const paragraphs: string[] = []
    
    for (let i = 0; i < paragraphCount; i++) {
      paragraphs.push(generateParagraph())
    }
    
    setGeneratedText(paragraphs.join('\n\n'))
  }

  const handleCopy = async () => {
    if (!generatedText) {
      toast.error('No text to copy')
      return
    }
    
    try {
      await navigator.clipboard.writeText(generatedText)
      toast.success('Text copied to clipboard')
    } catch {
      toast.error('Failed to copy text')
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4">
      <AnimatedBackground />
      
      <div className="w-full max-w-4xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Lorem Ipsum
          </h1>
          <p className="text-lg text-muted-foreground">
            Generate placeholder text with style
          </p>
        </div>

        <Card className="p-6 md:p-8 bg-card/80 backdrop-blur-sm border-border/50">
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="paragraph-count" className="text-sm font-medium tracking-wide">
                  Paragraphs: {paragraphCount}
                </Label>
              </div>
              
              <Slider
                id="paragraph-count"
                min={1}
                max={10}
                step={1}
                value={[paragraphCount]}
                onValueChange={(value) => setParagraphCount(value[0])}
                className="w-full"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleGenerate}
                className="flex-1"
                size="lg"
              >
                <ArrowsClockwise className="mr-2" />
                Generate
              </Button>
              
              <Button
                onClick={handleCopy}
                variant="outline"
                size="lg"
                disabled={!generatedText}
              >
                <Copy />
              </Button>
            </div>

            {generatedText ? (
              <div className="mt-6 p-6 rounded-lg bg-secondary/50 border border-border/30">
                <p className="text-base leading-relaxed whitespace-pre-wrap">
                  {generatedText}
                </p>
              </div>
            ) : (
              <div className="mt-6 p-12 rounded-lg bg-secondary/30 border border-dashed border-border/30 text-center">
                <p className="text-muted-foreground">
                  Click generate to create Lorem Ipsum text
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default App
