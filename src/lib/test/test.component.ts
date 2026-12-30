import {Component, ChangeDetectionStrategy} from '@angular/core';
import {LocalStored, SessionStored} from '../decorator';

@Component({
  template: ``,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: []
})
export class TestComponent {

  @LocalStored(1, 'test0')
  local = {foo: 5};

  @LocalStored(1, 'test-arr')
  localArr = {items: ['a', 'b', 'c']};

  @LocalStored(1, 'test-nested')
  localNested = {sort: {column: 'name', direction: 'asc'}};

  @SessionStored('test')
  session = {foo: 5};


}
