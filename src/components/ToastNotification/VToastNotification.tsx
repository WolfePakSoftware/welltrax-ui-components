import { IconName, OverlayToaster, Toaster } from '@blueprintjs/core';
import { ToastType } from './types';

export interface IToastNotificationProps {
  message: any;
  type?: ToastType;
  timeout?: number;
  onDismiss?: any;
  className?: any;
  action?: any;
  icon?: IconName;
  noIcon?: boolean;
}

let toaster: Promise<Toaster> | undefined = undefined;

export const showToastNotification = (props: IToastNotificationProps) => {
  const {
    action,
    className,
    icon,
    message,
    onDismiss,
    timeout,
    noIcon
  } = props;
  let type = props.type;
  type = type || 'none';
  const iconFromType: IconName =
    type === 'success'
      ? 'tick'
      : type === 'warning'
      ? 'warning-sign'
      : type === 'danger'
      ? 'delete'
      : 'blank';

  const iconfx = icon || iconFromType;
  const ToastProps = {
    message,
    onDismiss,
    action,
    className,
    intent: type,
    timeout: timeout || 3000,
    ...((!noIcon || iconfx !== 'blank') && { icon: iconfx })
  };

  if (!toaster) {
    toaster = OverlayToaster.create({
      className,
      canEscapeKeyClear: true,
      position: 'top-right'
    });
  }

  toaster.then(t => t.show(ToastProps));
};
