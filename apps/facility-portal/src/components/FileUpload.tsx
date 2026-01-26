import { useCallback, useState } from 'react'
import { Upload, FileText, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface FileUploadProps {
    onFileSelect: (file: File) => void
    isProcessing?: boolean
    acceptedTypes?: string[]
}

export function FileUpload({ onFileSelect, isProcessing = false, acceptedTypes = ['.pdf', '.png', '.jpg', '.jpeg'] }: FileUploadProps) {
    const [dragActive, setDragActive] = useState(false)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true)
        } else if (e.type === "dragleave") {
            setDragActive(false)
        }
    }, [])

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0]
            setSelectedFile(file)
        }
    }, [])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0])
        }
    }

    const handleRemoveFile = () => {
        setSelectedFile(null)
    }

    const handleAnalyze = () => {
        if (selectedFile) {
            onFileSelect(selectedFile)
        }
    }

    return (
        <div className="space-y-4">
            <div
                className={`
                    relative border-2 border-dashed rounded-xl p-12 text-center transition-all
                    ${dragActive
                        ? 'border-emerald-500 bg-emerald-50'
                        : selectedFile
                            ? 'border-emerald-300 bg-emerald-50/50'
                            : 'border-slate-300 hover:border-slate-400 bg-slate-50/50'
                    }
                `}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    accept={acceptedTypes.join(',')}
                    onChange={handleChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={isProcessing}
                />

                {selectedFile ? (
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center">
                            <FileText className="w-8 h-8 text-emerald-600" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-800">{selectedFile.name}</p>
                            <p className="text-sm text-slate-500">
                                {(selectedFile.size / 1024).toFixed(1)} KB
                            </p>
                        </div>
                        {!isProcessing && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="gap-1 text-slate-500 hover:text-red-600"
                                onClick={(e) => {
                                    e.stopPropagation()
                                    handleRemoveFile()
                                }}
                            >
                                <X className="w-4 h-4" />
                                ファイルを削除
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center">
                            <Upload className="w-8 h-8 text-slate-400" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-800">
                                帳票ファイルをドラッグ&ドロップ
                            </p>
                            <p className="text-sm text-slate-500">
                                または クリックしてファイルを選択
                            </p>
                        </div>
                        <p className="text-xs text-slate-400">
                            対応形式: PDF, PNG, JPG
                        </p>
                    </div>
                )}
            </div>

            {selectedFile && (
                <Button
                    type="button"
                    size="lg"
                    className="w-full gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                    onClick={handleAnalyze}
                    disabled={isProcessing}
                >
                    {isProcessing ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            AI解析中...
                        </>
                    ) : (
                        <>
                            <FileText className="w-5 h-5" />
                            AIで帳票を解析する
                        </>
                    )}
                </Button>
            )}
        </div>
    )
}
