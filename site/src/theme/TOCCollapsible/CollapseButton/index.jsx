import React from 'react';
import CollapseButton from '@theme-original/TOCCollapsible/CollapseButton';

export default function ContentsButton({collapsed, ...props}) {
  return <CollapseButton {...props} collapsed={collapsed} aria-expanded={!collapsed} />;
}
