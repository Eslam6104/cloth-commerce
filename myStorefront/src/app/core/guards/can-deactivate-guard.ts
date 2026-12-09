import { CanDeactivateFn } from '@angular/router';
import { ICanDeactivate } from '../models/canDeactivate.model';

export const canDeactivateGuard: CanDeactivateFn<ICanDeactivate> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  return component.canDeactivate ? component.canDeactivate() : true;
};
