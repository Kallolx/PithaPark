import { Category } from '../types';
import imgPitha from '../assets/cat/pitha.png';
import imgCombo from '../assets/cat/combo.png';
import imgAchar from '../assets/cat/achar.png';
import imgOther from '../assets/cat/other.png';

export const categories: Category[] = [
  {
    id: 'cat-pitha',
    slug: 'pitha',
    name: 'পিঠা',
    description: 'ঐতিহ্যবাহী নকশি পিঠা, পাটিসাপটা ও নানা স্বাদের দেশীয় পিঠা',
    image: imgPitha,
    iconName: 'Cookie',
    productCount: 4,
  },
  {
    id: 'cat-combo',
    slug: 'combo',
    name: 'কম্বো',
    description: 'বিশেষ আয়োজন ও উৎসবের জন্য স্পেশাল মিষ্টির কম্বো প্যাক',
    image: imgCombo,
    iconName: 'Package',
    productCount: 4,
  },
  {
    id: 'cat-achar',
    slug: 'achar',
    name: 'আচার',
    description: 'টক ঝাল মিষ্টি স্বাদের দারুণ সব দেশীয় আচার',
    image: imgAchar,
    iconName: 'Flame',
    productCount: 4,
  },
  {
    id: 'cat-others',
    slug: 'others',
    name: 'অন্যান্য',
    description: 'হরেক রকমের স্ন্যাকস, চানাচুর ও মজাদার নাস্তা',
    image: imgOther,
    iconName: 'Sparkles',
    productCount: 4,
  },
];
