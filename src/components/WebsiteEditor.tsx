import { useEffect, useRef } from "react";
import { useEditorStore } from "@/store/editor-store";

const WebsiteEditor = ({ component }: { component: React.ReactNode }) => {
    const canvasRef = useRef<HTMLDivElement>(null);
    const { selectedElementId, setSelectedElementId, styles, content, setContent } = useEditorStore();

    // Effect for element selection and inline editing
    useEffect(()=> {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const allElements = Array.from(canvas.querySelectorAll('*'));

        const handleClick = (e: MouseEvent) => {
            e.stopPropagation();
            const target = e.currentTarget as HTMLElement;
            setSelectedElementId(target.dataset.editorId || null);
        }

        const handleDoubleClick = (e: MouseEvent) => {
            e.stopPropagation();
            const target = e.currentTarget as HTMLElement;
            target.contentEditable = 'true';
            target.focus();
            target.style.outline = '2px solid #f59e0b'; // Highlight the element

            const handleBlur = () => {
                target.contentEditable = 'false';
                const newText = target.innerText;
                const elementId = target.dataset.editorId;
                if (elementId) {
                    setContent(elementId, newText);
                }
                // Restore selection outline after editing
                if (target.dataset.editorId === useEditorStore.getState().selectedElementId) {
                    target.style.outline = '2px solid #3b82f6';
                } else {
                    target.style.outline = 'none';
                }
                target.removeEventListener('blur', handleBlur);
            };
            target.addEventListener('blur', handleBlur);
        }

        allElements.forEach((el, ind) => {
            const element = el as HTMLElement;
            element.dataset.editorId = `element-${ind}`;
            element.addEventListener('click', handleClick);
            element.addEventListener('dblclick', handleDoubleClick);
        })

        return () => {
            allElements.forEach((el) => {
                const element = el as HTMLElement;
                element.removeEventListener('click', handleClick);
                element.removeEventListener('dblclick', handleDoubleClick);
            });
        };
    }, [setSelectedElementId, setContent]);

    // Effect for applying styles and content from the store (no changes needed)
    useEffect(() => {
        Object.entries(styles).forEach(([id, style]) => {
            const element = document.querySelector(`[data-editor-id='${id}']`) as HTMLElement;
            if (element) Object.assign(element.style, style);
        });
        Object.entries(content).forEach(([id, text]) => {
            const element = document.querySelector(`[data-editor-id='${id}']`) as HTMLElement;
            if (element && element.innerText !== text) {
                element.innerText = text;
            }
        });
    }, [styles, content]);

    // Effect for highlighting the selected element (no changes needed)
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const previouslySelected = canvas.querySelector('[data-selected="true"]');
        if (previouslySelected) {
            (previouslySelected as HTMLElement).style.outline = 'none';
            previouslySelected.removeAttribute('data-selected');
        }
        if (selectedElementId) {
            const elementToSelect = canvas.querySelector(`[data-editor-id='${selectedElementId}']`) as HTMLElement;
            if (elementToSelect) {
                if (elementToSelect.contentEditable !== 'true') {
                    elementToSelect.style.outline = '2px solid #3b82f6';
                }
                elementToSelect.dataset.selected = 'true';
            }
        }
    }, [selectedElementId]);

    return (
        <div className="w-full h-full border border-gray-300 rounded-lg p-4" 
        onClick={() => setSelectedElementId(null)} // click outside the component to deselect
        >
            <div
            ref={canvasRef}
                onClick={(e) => e.stopPropagation()} // Stop clicks inside the component from reaching the wrapper
            >
                {component}
            </div>
        </div>
    );
};

export default WebsiteEditor;