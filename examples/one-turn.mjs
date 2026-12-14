import {makeWebExcerpt, withWebExcerpt} from '../src/index.ts';
const ordinary=[
  {role:'system',content:'Answer the user plainly.'},
  {role:'user',content:'When should we avoid going?'}
];
const selected=makeWebExcerpt('The gallery is closed on Tuesdays.','https://example.org/gallery?token=not-shared');
console.log(JSON.stringify(withWebExcerpt(ordinary,selected),null,2));
