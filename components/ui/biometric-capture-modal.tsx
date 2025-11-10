"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Fingerprint, CheckCircle2, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface BiometricCaptureModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onComplete: (captures: number) => void
}

export function BiometricCaptureModal({ open, onOpenChange, onComplete }: BiometricCaptureModalProps) {
  const [captures, setCaptures] = useState<boolean[]>([false, false, false])
  const [isScanning, setIsScanning] = useState(false)
  const [currentCapture, setCurrentCapture] = useState(0)

  useEffect(() => {
    if (!open) {
      setCaptures([false, false, false])
      setCurrentCapture(0)
      setIsScanning(false)
    }
  }, [open])

  const handleCapture = () => {
    if (isScanning || currentCapture >= 3) return

    setIsScanning(true)

    // Simula o processo de captura de biometria
    setTimeout(() => {
      const newCaptures = [...captures]
      newCaptures[currentCapture] = true
      setCaptures(newCaptures)
      setIsScanning(false)
      setCurrentCapture(currentCapture + 1)
    }, 2000)
  }

  const handleComplete = () => {
    const completedCaptures = captures.filter(Boolean).length
    onComplete(completedCaptures)
  }

  const handleCancel = () => {
    onOpenChange(false)
  }

  const completedCount = captures.filter(Boolean).length
  const allCaptured = completedCount === 3

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Cadastro de Biometria</DialogTitle>
          <DialogDescription className="text-center">
            Capture sua digital 3 vezes para garantir a precisão
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Fingerprint Scanner Visual */}
          <div className="flex justify-center">
            <div className="relative">
              <div
                className={cn(
                  "w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-300",
                  isScanning && "animate-pulse bg-primary/20",
                )}
              >
                <Fingerprint
                  className={cn(
                    "w-16 h-16 text-primary transition-all duration-300",
                    isScanning && "scale-110 text-primary",
                  )}
                />
              </div>
              {isScanning && (
                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              )}
            </div>
          </div>

          {/* Capture Progress */}
          <div className="space-y-3">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className={cn(
                  "flex items-center gap-3 p-4 rounded-lg border-2 transition-all duration-500",
                  captures[index]
                    ? "border-green-500 bg-green-50 dark:bg-green-950/30"
                    : currentCapture === index && isScanning
                      ? "border-primary bg-primary/5 animate-pulse"
                      : "border-muted bg-muted/50",
                )}
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
                    captures[index]
                      ? "bg-green-500 scale-110"
                      : currentCapture === index && isScanning
                        ? "bg-primary animate-pulse"
                        : "bg-muted",
                  )}
                >
                  {captures[index] ? (
                    <CheckCircle2 className="w-6 h-6 text-white animate-in zoom-in duration-300" />
                  ) : (
                    <span className="text-sm font-bold text-muted-foreground">{index + 1}</span>
                  )}
                </div>
                <div className="flex-1">
                  <p
                    className={cn(
                      "font-medium transition-colors",
                      captures[index] ? "text-green-600 dark:text-green-400" : "text-foreground",
                    )}
                  >
                    {captures[index]
                      ? `Digital ${index + 1} - Capturada ✓`
                      : currentCapture === index && isScanning
                        ? `Capturando digital ${index + 1}...`
                        : `Digital ${index + 1}`}
                  </p>
                </div>
                {captures[index] && <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />}
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Progresso</span>
              <span className="font-medium">{completedCount}/3 capturas</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${(completedCount / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={handleCancel}>
              <X className="mr-2 h-4 w-4" />
              Cancelar
            </Button>
            {allCaptured ? (
              <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={handleComplete}>
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Concluir
              </Button>
            ) : (
              <Button className="flex-1" onClick={handleCapture} disabled={isScanning || allCaptured}>
                <Fingerprint className="mr-2 h-4 w-4" />
                {isScanning ? "Capturando..." : "Capturar Digital"}
              </Button>
            )}
          </div>

          {allCaptured && (
            <div className="text-center p-3 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-500 animate-in fade-in slide-in-from-bottom duration-500">
              <p className="text-sm font-medium text-green-600 dark:text-green-400">
                🎉 Todas as biometrias foram capturadas com sucesso!
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
