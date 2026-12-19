import {
  Units,
  type UnitsType
} from '@/features/interfaces/article.base.dto';

import { capitalize } from '@/shared/utils/capitalize-formatter';

interface ComboBoxUnitsProps {
  value: UnitsType;
  onChange: (value: UnitsType) => void;
  className?: string;
}

export const ComboBoxUnits = ({
  value,
  onChange,
  className = ''
}: ComboBoxUnitsProps) => {
  return (
    <select
      className={`admin-form__input ${className}`.trim()}
      value={value}
      onChange={(e) => onChange(e.target.value as UnitsType)}
    >
      {Units.map((unit) => (
        <option
          key={unit}
          value={unit}
        >
          {capitalize(unit)}
        </option>
      ))}
    </select>
  );
};