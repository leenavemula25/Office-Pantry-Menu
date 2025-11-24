import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'category'
})
export class CategoryPipe implements PipeTransform {

  transform(items:any[],cat:string) {
    if(!cat ) return items;

    return items.filter(x=>x.category===cat);
  }

}
