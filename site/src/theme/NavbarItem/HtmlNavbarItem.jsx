import React from 'react';
import HtmlNavbarItem from '@theme-original/NavbarItem/HtmlNavbarItem';

export default function HtmlMenuItem(props) {
  // The mobile menu and dropdowns both place items directly inside a list.
  return <HtmlNavbarItem {...props} isDropdownItem={props.mobile || props.isDropdownItem} />;
}
