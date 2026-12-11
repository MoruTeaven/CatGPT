import { createElement } from 'react';
import { Cat, Check, ChevronDown, Copy, Globe, Menu, Plus, Send, Trash2 } from 'lucide-react';

type IconProps = { size?: number };

export const CatIcon = ({ size = 18 }: IconProps) => createElement(Cat, { size });
export const CheckIcon = ({ size = 14 }: IconProps) => createElement(Check, { size });
export const ChevronDownIcon = ({ size = 14 }: IconProps) => createElement(ChevronDown, { size });
export const CopyIcon = ({ size = 14 }: IconProps) => createElement(Copy, { size });
export const GlobeIcon = ({ size = 16 }: IconProps) => createElement(Globe, { size });
export const MenuIcon = ({ size = 18 }: IconProps) => createElement(Menu, { size });
export const PlusIcon = ({ size = 16 }: IconProps) => createElement(Plus, { size });
export const TrashIcon = ({ size = 14 }: IconProps) => createElement(Trash2, { size });
export const SendIcon = ({ size = 18 }: IconProps) => createElement(Send, { size, fill: 'currentColor' });
