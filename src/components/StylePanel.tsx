import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Copy, Check } from "lucide-react";
import { useEditorStore } from "@/store/editor-store";
import React from "react";

const FONT_SIZES = [
  '12px', '14px', '16px', '18px', '20px', '24px', '30px', '36px', '48px', '60px', '72px',
];

const FONT_WEIGHTS = [ '300', '400', '500', '600', '700', '800', '900'];

const LETTER_SPACINGS = [ 'normal', '0.5px', '1px', '1.5px', '2px', '2.5px', '3px', '5px'];

const StylePanel = () => {
  const { selectedElementId, styles, setStyle } = useEditorStore();
  const [copiedColor, setCopiedColor] = React.useState(false);
  const [copiedBgColor, setCopiedBgColor] = React.useState(false);
  const [lineHeight, setLineHeight] = React.useState<string | number>('');

  const handleCopy = (color: string, type: 'color' | 'bgColor') => {
    if (color) {
      navigator.clipboard.writeText(color);
      if (type === 'color') {
        setCopiedColor(true);
        setTimeout(() => setCopiedColor(false), 1500);
      } else {
        setCopiedBgColor(true);
        setTimeout(() => setCopiedBgColor(false), 1500);
      }
    }
  };

  const displayStyles = React.useMemo(() => {
    if(selectedElementId){
      const element = document.querySelector(`[data-editor-id="${selectedElementId}"]`) as HTMLElement;
      if(element){
        const computedStyle = window.getComputedStyle(element);
        const storeStyles = styles[selectedElementId] || {};
        return {
          color: storeStyles.color || computedStyle.color || '',
          fontSize: (typeof storeStyles.fontSize === 'number' ? `${storeStyles.fontSize}px` : storeStyles.fontSize) || computedStyle.fontSize || '',
          fontWeight: storeStyles.fontWeight || computedStyle.fontWeight || '',
          lineHeight: storeStyles.lineHeight || computedStyle.lineHeight || '',
          letterSpacing: storeStyles.letterSpacing || computedStyle.letterSpacing || '',
          backgroundColor: storeStyles.backgroundColor || computedStyle.backgroundColor || '',
        }
      }
    }
    return {};
  }, [selectedElementId, styles]);

  React.useEffect(() => {
    if (displayStyles.lineHeight) {
      const lh = displayStyles.lineHeight;
      const parsed = parseInt(String(lh), 10);
      if (!isNaN(parsed)) {
        setLineHeight(parsed);
      } else {
        setLineHeight(lh);
      }
    }
  }, [displayStyles.lineHeight]);

  const handleStyleChange = (property: keyof React.CSSProperties, value: string) => {
    if (selectedElementId) {
      let styleValue: string | number = value;
      if (property === 'lineHeight') {
        styleValue = `${value}px`;
      }
      setStyle(selectedElementId, { [property]: styleValue });
    }
  };

  return (
    <div className="w-96 border-r border-gray-200 dark:border-gray-800 p-4 space-y-6 bg-gray-50">
      <div>
        <h2 className="text-xl font-semibold">Runable AI</h2>
        <p className="text-xs text-gray-400 truncate">Editing: {selectedElementId}</p>

        {
          selectedElementId ? (

            <div className="space-y-4 mt-6">
              <div className="flex space-x-2 justify-between">
                <div className="space-y-2 w-full">
                  <Label htmlFor="fontSize">Font Size</Label>
                  <Select
                    key={selectedElementId}
                    value={displayStyles.fontSize || ''}
                    onValueChange={(value) => handleStyleChange('fontSize', value)}
                  >
                    <SelectTrigger className="dark:border-gray-600 w-full">
                      <SelectValue placeholder="Select font size" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600">
                      {FONT_SIZES.map(size => (
                        <SelectItem key={size} value={size}>{size}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 w-full">
                  <Label htmlFor="fontSize">Font Weight</Label>
                  <Select
                    key={`${selectedElementId}-fontWeight`}
                    value={String(displayStyles.fontWeight || '')}
                    onValueChange={(value) => handleStyleChange('fontWeight', value)}
                  >
                    <SelectTrigger className="dark:border-gray-600 w-full">
                      <SelectValue placeholder="Select font weight" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600">
                      {FONT_WEIGHTS.map(weight => (
                        <SelectItem key={weight} value={weight}>{weight}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="color">Font Color</Label>
                <div className="flex items-center space-x-2 border rounded-lg">
                  <input type="color" value={displayStyles.color || ''} onChange={(e) => handleStyleChange('color', e.target.value)} name="color" id="color" className="h-8 w-12 border-none rounded-md bg-transparent" />
                  <Input type="text" value={displayStyles.color || ''} onChange={(e) => handleStyleChange('color', e.target.value)} name="colorText" id="colorText" placeholder="#000000" className="border-none bg-transparent" />
                  <Button variant="ghost" size="icon" onClick={() => handleCopy(displayStyles.color || '', 'color')} className="dark:border-gray-600 bg-gray-100">
                    {copiedColor ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              
              <div className="flex space-x-2 justify-between">
                <div className="space-y-2 w-full">
                  <Label htmlFor="lineHeight">Line Height (px)</Label>
                  <Input
                    type="number"
                    value={String(lineHeight)}
                    onChange={(e) => {
                      setLineHeight(e.target.value);
                      handleStyleChange('lineHeight', e.target.value);
                    }}
                    name="lineHeight"
                    id="lineHeight"
                    placeholder="Enter line height"
                    className="dark:border-gray-600 w-full"
                  />
                </div>

                <div className="space-y-2 w-full">
                  <Label htmlFor="letterSpacing">Letter Spacing</Label>
                  <Select
                    key={`${selectedElementId}-letterSpacing`}
                    value={String(displayStyles.letterSpacing || '')}
                    onValueChange={(value) => handleStyleChange('letterSpacing', value)}
                  >
                    <SelectTrigger className="dark:border-gray-600 w-full">
                      <SelectValue placeholder="Select letter spacing" />
                    </SelectTrigger>
                    <SelectContent className="dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600">
                      {LETTER_SPACINGS.map(spacing => (
                        <SelectItem key={spacing} value={spacing}>{spacing}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="backgroundColor">Background Color</Label>
                <div className="flex items-center space-x-2 border rounded-lg">
                  <input type="color" value={displayStyles.backgroundColor || ''} onChange={(e) => handleStyleChange('backgroundColor', e.target.value)} name="backgroundColor" id="backgroundColor" className="h-8 w-12 border-none rounded-md bg-transparent" />
                  <Input type="text" value={displayStyles.backgroundColor || ''} onChange={(e) => handleStyleChange('backgroundColor', e.target.value)} name="backgroundColorText" id="backgroundColorText" placeholder="#000000" className="border-none bg-transparent" />
                  <Button variant="ghost" size="icon" onClick={() => handleCopy(displayStyles.backgroundColor || '', 'bgColor')} className="dark:border-gray-600 bg-gray-100">
                    {copiedBgColor ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 mt-6">
              Select an element to edit its styles
            </div>
          )
        }

      </div>
    </div>
  );
}

export default StylePanel;
