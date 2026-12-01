import React, { useState } from 'react';
import { DatePicker, Input, InputNumber, Select, Tooltip } from 'antd';
import dayjs from 'dayjs';

/** Shared floating-label filter used inside table heading cells. */
export default function ColumnFilter({
  label,
  type = 'text',
  value,
  onChange,
  emptyValue,
  options,
  controlProps = {},
}) {
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const hasValue = value !== '' && value !== null && value !== undefined && value !== emptyValue;
  const raised = focused || open || hasValue;
  const shared = {
    className: 'column-filter-control',
    size: 'small',
    variant: 'borderless',
    'aria-label': label,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    ...controlProps,
  };

  let control;
  if (type === 'date') {
    control = <DatePicker {...shared} format="DD.MM.YYYY" placeholder="" value={value ? dayjs(value) : null}
      onChange={(date) => onChange(date ? date.format('YYYY-MM-DD') : '')} />;
  } else if (type === 'number') {
    control = <InputNumber {...shared} controls={false} value={hasValue ? value : null}
      onChange={(next) => onChange(next == null ? '' : String(next))} />;
  } else if (type === 'select') {
    control = <Select {...shared} value={hasValue ? value : undefined} options={options}
      allowClear onChange={(next) => onChange(next ?? emptyValue ?? '')}
      onOpenChange={setOpen} />;
  } else {
    control = <Input {...shared} allowClear value={value ?? ''}
      onChange={(event) => onChange(event.target.value)} />;
  }

  return (
    <Tooltip title={`Фильтр по колонке "${label}"`}>
      <div className={`column-filter-header${raised ? ' is-raised' : ''}`}>
        <div className="column-filter-main">
          <span className="column-filter-label">{label}</span>
          {control}
        </div>
      </div>
    </Tooltip>
  );
}
