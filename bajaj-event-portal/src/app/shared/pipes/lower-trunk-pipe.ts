import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'lowerTrunk'
})
export class LowerTrunkPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
