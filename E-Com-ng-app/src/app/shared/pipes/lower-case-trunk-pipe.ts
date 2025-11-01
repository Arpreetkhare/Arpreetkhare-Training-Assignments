import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'lowerCaseTrunk'
})
export class LowerCaseTrunkPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
