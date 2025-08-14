"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { 
    Bold, 
    Italic, 
    Underline, 
    List, 
    ListOrdered, 
    AlignLeft, 
    AlignCenter, 
    AlignRight, 
    Copy,
    Save,
    Type,
    Paperclip,
    X,
    File,
    Image,
    FileText,
    Upload
} from "lucide-react"

interface FileAttachment {
    id: string
    file: File
    type: 'image' | 'document' | 'other'
    size: string
    preview?: string
}

export default function CreateProposition() {
    const [objet, setObjet] = useState("")
    const [contenu, setContenu] = useState("")
    const [attachments, setAttachments] = useState<FileAttachment[]>([])
    const [isDragOver, setIsDragOver] = useState(false)
    const [formatState, setFormatState] = useState({
        bold: false,
        italic: false,
        underline: false,
        list: false,
        orderedList: false,
        alignLeft: false,
        alignCenter: false,
        alignRight: false
    })
    const fileInputRef = useRef<HTMLInputElement>(null)
    const editorRef = useRef<HTMLDivElement>(null)

    // Détecter l'état du formatage
    const updateFormatState = () => {
        const selection = window.getSelection()
        const editor = editorRef.current

        // Déterminer l'élément de bloc courant pour l'alignement
        let blockEl: HTMLElement | null = null
        if (selection && selection.rangeCount > 0) {
            let node: Node | null = selection.anchorNode
            if (node && node.nodeType === Node.TEXT_NODE) {
                node = node.parentElement
            }
            let el = (node as HTMLElement) || null
            while (el && editor && el !== editor && el.parentElement) {
                if (['P', 'DIV', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6'].includes(el.tagName)) {
                    blockEl = el
                    break
                }
                el = el.parentElement as HTMLElement
            }
            if (!blockEl && editor) blockEl = editor
        }

        const computedAlign = blockEl ? window.getComputedStyle(blockEl).textAlign : 'left'
        const isLeft = computedAlign === 'left' || computedAlign === 'start'
        const isCenter = computedAlign === 'center'
        const isRight = computedAlign === 'right' || computedAlign === 'end'

        const newState = {
            bold: document.queryCommandState('bold'),
            italic: document.queryCommandState('italic'),
            underline: document.queryCommandState('underline'),
            list: document.queryCommandState('insertUnorderedList'),
            orderedList: document.queryCommandState('insertOrderedList'),
            alignLeft: isLeft,
            alignCenter: isCenter,
            alignRight: isRight,
        }
        setFormatState(newState)
    }

    // Gérer les raccourcis clavier
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.ctrlKey || e.metaKey) {
            switch (e.key.toLowerCase()) {
                case 'b':
                    e.preventDefault()
                    handleFormat('bold')
                    break
                case 'i':
                    e.preventDefault()
                    handleFormat('italic')
                    break
                case 'u':
                    e.preventDefault()
                    handleFormat('underline')
                    break
            }
        }
    }

    // Synchroniser l'état sur changements de sélection (souris/clavier)
    useEffect(() => {
        const onSelectionChange = () => {
            const sel = window.getSelection()
            const editor = editorRef.current
            if (!sel || !editor) return
            const node = sel.anchorNode
            if (node && editor.contains(node)) {
                updateFormatState()
            }
        }
        document.addEventListener('selectionchange', onSelectionChange)
        return () => {
            document.removeEventListener('selectionchange', onSelectionChange)
        }
    }, [])

    const handleFormat = (format: string) => {
        const editor = editorRef.current
        if (!editor) return

        // Restaurer la sélection
        const selection = window.getSelection()
        if (!selection || selection.rangeCount === 0) return

        const range = selection.getRangeAt(0)
        
        switch (format) {
            case 'bold':
                document.execCommand('bold', false)
                break
            case 'italic':
                document.execCommand('italic', false)
                break
            case 'underline':
                document.execCommand('underline', false)
                break
            case 'list':
                // Vérifier si on est déjà dans une liste
                const isInList = document.queryCommandState('insertUnorderedList')
                if (isInList) {
                    document.execCommand('outdent', false)
                } else {
                    document.execCommand('insertUnorderedList', false)
                }
                break
            case 'orderedList':
                // Vérifier si on est déjà dans une liste numérotée
                const isInOrderedList = document.queryCommandState('insertOrderedList')
                if (isInOrderedList) {
                    document.execCommand('outdent', false)
                } else {
                    document.execCommand('insertOrderedList', false)
                }
                break
            case 'alignLeft':
                document.execCommand('justifyLeft', false)
                break
            case 'alignCenter':
                document.execCommand('justifyCenter', false)
                break
            case 'alignRight':
                document.execCommand('justifyRight', false)
                break
        }

        // Restaurer le focus
        editor.focus()
        
        // Mettre à jour le contenu et l'état
        setContenu(editor.innerHTML)
        setTimeout(updateFormatState, 0)
    }

    const handleCopy = async () => {
        try {
            // Copier le contenu HTML formaté
            const editor = editorRef.current
            if (editor) {
                await navigator.clipboard.writeText(editor.innerHTML)
            }
        } catch (err) {
            console.error('Erreur lors de la copie:', err)
        }
    }

    const handleEditorInput = () => {
        const editor = editorRef.current
        if (editor) {
            setContenu(editor.innerHTML)
        }
    }

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault()
        
        // Obtenir le texte brut du presse-papiers
        const text = e.clipboardData.getData('text/plain')
        
        // Insérer le texte à la position du curseur
        document.execCommand('insertText', false, text)
        
        // Mettre à jour le contenu
        setTimeout(() => {
            const editor = editorRef.current
            if (editor) {
                setContenu(editor.innerHTML)
            }
        }, 0)
    }

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes'
        const k = 1024
        const sizes = ['Bytes', 'KB', 'MB', 'GB']
        const i = Math.floor(Math.log(bytes) / Math.log(k))
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    }

    const getFileType = (file: File): 'image' | 'document' | 'other' => {
        if (file.type.startsWith('image/')) return 'image'
        if (file.type.includes('pdf') || file.type.includes('document') || file.type.includes('text')) return 'document'
        return 'other'
    }

    const getFileIcon = (type: 'image' | 'document' | 'other') => {
        switch (type) {
            case 'image': return <Image className="h-4 w-4" />
            case 'document': return <FileText className="h-4 w-4" />
            default: return <File className="h-4 w-4" />
        }
    }

    const handleFileSelect = (files: FileList | null) => {
        if (!files) return
        
        Array.from(files).forEach(file => {
            const fileType = getFileType(file)
            const attachment: FileAttachment = {
                id: Math.random().toString(36).substr(2, 9),
                file,
                type: fileType,
                size: formatFileSize(file.size)
            }

            if (fileType === 'image') {
                const reader = new FileReader()
                reader.onload = (e) => {
                    attachment.preview = e.target?.result as string
                    setAttachments(prev => [...prev, attachment])
                }
                reader.readAsDataURL(file)
            } else {
                setAttachments(prev => [...prev, attachment])
            }
        })
    }

    const removeAttachment = (id: string) => {
        setAttachments(prev => prev.filter(att => att.id !== id))
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(false)
        handleFileSelect(e.dataTransfer.files)
    }

    return (
        <div className="flex-1 px-4 md:px-20 lg:px-30">
            <div className="flex py-8 md:py-16 flex-col lg:flex-row gap-6">
                {/* Zone principale - Éditeur */}
                <div className="flex-1 space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Rédiger une proposition</h2>
                        <p className="text-sm md:text-base text-muted-foreground">Créez et formatez votre proposition avec nos outils professionnels</p>
                    </div>
                    
                    <div className="space-y-6">
                        {/* Champ objet */}
                        <div className="space-y-2">
                            <label htmlFor="objet" className="text-sm font-medium text-foreground">
                                Objet de la proposition
                            </label>
                            <input
                                type="text"
                                id="objet"
                                value={objet}
                                onChange={(e) => setObjet(e.target.value)}
                                placeholder="Entrez l'objet de votre proposition..."
                                className="w-full px-3 md:px-4 py-2 md:py-3 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors text-sm md:text-base"
                            />
                        </div>

                        {/* Barre d'outils de formatage */}
                        <div className="border border-border rounded-lg bg-card p-2 md:p-3">
                            <div className="flex items-center gap-1 md:gap-2 flex-wrap">
                                <Button
                                    variant={formatState.bold ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => handleFormat('bold')}
                                    className={`h-7 md:h-8 w-7 md:w-8 p-0 ${
                                        formatState.bold 
                                            ? 'bg-primary text-primary-foreground' 
                                            : 'hover:bg-accent'
                                    }`}
                                    title="Gras (Ctrl+B)"
                                >
                                    <Bold className="h-3 md:h-4 w-3 md:w-4" />
                                </Button>
                                
                                <Button
                                    variant={formatState.italic ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => handleFormat('italic')}
                                    className={`h-7 md:h-8 w-7 md:w-8 p-0 ${
                                        formatState.italic 
                                            ? 'bg-primary text-primary-foreground' 
                                            : 'hover:bg-accent'
                                    }`}
                                    title="Italique (Ctrl+I)"
                                >
                                    <Italic className="h-3 md:h-4 w-3 md:w-4" />
                                </Button>
                                
                                <Button
                                    variant={formatState.underline ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => handleFormat('underline')}
                                    className={`h-7 md:h-8 w-7 md:w-8 p-0 ${
                                        formatState.underline 
                                            ? 'bg-primary text-primary-foreground' 
                                            : 'hover:bg-accent'
                                    }`}
                                    title="Souligné (Ctrl+U)"
                                >
                                    <Underline className="h-3 md:h-4 w-3 md:w-4" />
                                </Button>
                                
                                <div className="hidden md:block w-px h-6 bg-border mx-2" />
                                
                                <Button
                                    variant={formatState.list ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => handleFormat('list')}
                                    className={`h-7 md:h-8 w-7 md:w-8 p-0 ${
                                        formatState.list 
                                            ? 'bg-primary text-primary-foreground' 
                                            : 'hover:bg-accent'
                                    }`}
                                    title="Liste à puces"
                                >
                                    <List className="h-3 md:h-4 w-3 md:w-4" />
                                </Button>
                                
                                <Button
                                    variant={formatState.orderedList ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => handleFormat('orderedList')}
                                    className={`h-7 md:h-8 w-7 md:w-8 p-0 ${
                                        formatState.orderedList 
                                            ? 'bg-primary text-primary-foreground' 
                                            : 'hover:bg-accent'
                                    }`}
                                    title="Liste numérotée"
                                >
                                    <ListOrdered className="h-3 md:h-4 w-3 md:w-4" />
                                </Button>
                                
                                <div className="hidden md:block w-px h-6 bg-border mx-2" />
                                
                                <Button
                                    variant={formatState.alignLeft ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => handleFormat('alignLeft')}
                                    className={`h-7 md:h-8 w-7 md:w-8 p-0 ${
                                        formatState.alignLeft 
                                            ? 'bg-primary text-primary-foreground' 
                                            : 'hover:bg-accent'
                                    }`}
                                    title="Aligné à gauche"
                                >
                                    <AlignLeft className="h-3 md:h-4 w-3 md:w-4" />
                                </Button>
                                
                                <Button
                                    variant={formatState.alignCenter ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => handleFormat('alignCenter')}
                                    className={`h-7 md:h-8 w-7 md:w-8 p-0 ${
                                        formatState.alignCenter 
                                            ? 'bg-primary text-primary-foreground' 
                                            : 'hover:bg-accent'
                                    }`}
                                    title="Centré"
                                >
                                    <AlignCenter className="h-3 md:h-4 w-3 md:w-4" />
                                </Button>
                                
                                <Button
                                    variant={formatState.alignRight ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => handleFormat('alignRight')}
                                    className={`h-7 md:h-8 w-7 md:w-8 p-0 ${
                                        formatState.alignRight 
                                            ? 'bg-primary text-primary-foreground' 
                                            : 'hover:bg-accent'
                                    }`}
                                    title="Aligné à droite"
                                >
                                    <AlignRight className="h-3 md:h-4 w-3 md:w-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Zone de texte principale */}
                        <div className="space-y-2">
                            <label htmlFor="contenu" className="text-sm font-medium text-foreground">
                                Contenu de la proposition
                            </label>
                            <div
                                ref={editorRef}
                                contentEditable
                                onInput={handleEditorInput}
                                onPaste={handlePaste}
                                onKeyDown={handleKeyDown}
                                className="w-full min-h-[300px] px-3 md:px-4 py-3 md:py-4 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors text-sm leading-relaxed overflow-y-auto"
                                style={{
                                    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
                                }}
                                data-placeholder="Rédigez votre proposition ici... Utilisez les outils de formatage ci-dessus pour mettre en forme votre texte."
                            />
                            <style jsx>{`
                                [contenteditable]:empty:before {
                                    content: attr(data-placeholder);
                                    color: hsl(var(--muted-foreground));
                                    pointer-events: none;
                                }
                            `}</style>
                        </div>

                        {/* Boutons d'action */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-4">
                            <Button
                                onClick={() => {/* Logique de sauvegarde */}}
                                className="bg-primary text-primary-foreground hover:bg-primary/90 order-1 sm:order-none"
                            >
                                <Save className="h-4 w-4 mr-2" />
                                Enregistrer
                            </Button>
                            
                            <Button
                                variant="outline"
                                onClick={handleCopy}
                                className="border-border hover:bg-accent order-2 sm:order-none"
                            >
                                <Copy className="h-4 w-4 mr-2" />
                                Copier
                            </Button>
                            
                            <Button
                                variant="secondary"
                                onClick={() => {/* Logique de prévisualisation */}}
                                className="order-3 sm:order-none"
                            >
                                <Type className="h-4 w-4 mr-2" />
                                Prévisualiser
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Zone de pièces jointes - à droite en vertical */}
                <div className="lg:w-80 space-y-4">
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-foreground">Pièces jointes</h3>
                        
                        {/* Zone de drop */}
                        <div
                            className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors ${
                                isDragOver 
                                    ? 'border-primary bg-primary/5' 
                                    : 'border-border hover:border-primary/50'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                            <Upload className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground mb-1">
                                Glissez-déposez vos fichiers ici ou
                            </p>
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="text-primary hover:underline text-sm font-medium"
                            >
                                cliquez pour sélectionner
                            </button>
                            <p className="text-xs text-muted-foreground mt-1">
                                PDF, images, documents (max 10MB par fichier)
                            </p>
                        </div>

                        {/* Liste des pièces jointes */}
                        {attachments.length > 0 && (
                            <div className="space-y-2">
                                {attachments.map((attachment) => (
                                    <div
                                        key={attachment.id}
                                        className="flex items-center gap-3 p-3 border border-border rounded-lg bg-card"
                                    >
                                        <div className="flex-shrink-0">
                                            {attachment.preview ? (
                                                <img
                                                    src={attachment.preview}
                                                    alt={attachment.file.name}
                                                    className="h-8 w-8 object-cover rounded"
                                                />
                                            ) : (
                                                <div className="h-8 w-8 bg-muted rounded flex items-center justify-center">
                                                    {getFileIcon(attachment.type)}
                                                </div>
                                            )}
                                        </div>
                                        
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-foreground truncate">
                                                {attachment.file.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {attachment.size}
                                            </p>
                                        </div>
                                        
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => removeAttachment(attachment.id)}
                                            className="h-6 w-6 p-0 hover:bg-destructive/10 hover:text-destructive"
                                        >
                                            <X className="h-3 w-3" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <input
                            ref={fileInputRef}
                            type="file"
                            multiple
                            onChange={(e) => handleFileSelect(e.target.files)}
                            className="hidden"
                            accept="image/*,.pdf,.doc,.docx,.txt"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}