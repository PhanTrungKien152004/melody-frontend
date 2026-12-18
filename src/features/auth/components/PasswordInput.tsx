import { useState } from 'react';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';

import IconButton from '@/components/ui/IconButton';
import Input, { type InputProps } from '@/components/ui/Input';

type PasswordInputProps = Omit<InputProps, 'leadingIcon' | 'trailingElement' | 'type'>;

function PasswordInput(props: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <Input
      {...props}
      leadingIcon={<LockKeyhole className="size-4" />}
      trailingElement={
        <IconButton
          className="size-8 bg-transparent"
          icon={isVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          label={
            isVisible
              ? `Hide ${props.label.toLocaleLowerCase()}`
              : `Show ${props.label.toLocaleLowerCase()}`
          }
          onClick={() => setIsVisible((current) => !current)}
          size="sm"
        />
      }
      type={isVisible ? 'text' : 'password'}
    />
  );
}

export default PasswordInput;
