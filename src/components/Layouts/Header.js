/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { LogoJotformColor, IconChevronDown, IconBarsThin } from '@jotforminc/svg-icons';
import { Button } from '@jotforminc/magnet';

const Header = () => {
  return (
    <div className='max-width flex w-full h-full bg-opacity-100 justify-between bg-white items-center pb-5 px-3 lg:px-0'>
      <LogoJotformColor className='min-w-30 min-h-7 w-37 h-7 mt-5' />
      <div className='flex flex-row items-center divide-x gap-7 divide-navy-50 mt-5'>
        <div className='hidden lg:flex items-center gap-7'>
          <a href='#' className='text-center color-navy-700 text-sm font-normal font-circular'>My Forms</a>
          <a href='#' className='text-center color-navy-700 text-sm font-normal font-circular'>
            Templates
            <IconChevronDown className='h-3 w-4 ml-1' />
          </a>
          <a href='#' className='text-center color-navy-700 text-sm font-normal font-circular'>
            Integrations
            <IconChevronDown className='h-3 w-4 ml-1' />
          </a>
          <a href='#' className='text-center color-navy-700 text-sm font-normal font-circular'>
            Products
            <IconChevronDown className='h-3 w-4 ml-1' />
          </a>
          <a href='#' className='text-center color-navy-700 text-sm font-normal font-circular'>
            Features
            <IconChevronDown className='h-3 w-4 ml-1' />
          </a>
          <a href='#' className='text-center color-navy-700 text-sm font-normal font-circular'>
            Support
            <IconChevronDown className='h-3 w-4 ml-1' />
          </a>
          <a href='#' className='text-center color-navy-700 text-sm font-normal font-circular'>
            Pricing
          </a>
        </div>
        <div className='flex items-center gap-2'>
          <Button
            colorStyle="neutral"
            variant="ghost"
            className='hidden lg:inline-flex'
          >
            Login
          </Button>
          <Button
            colorStyle='forms'
            className='hidden lg:inline-flex'
          >
            Sign Up For Free
          </Button>
          <Button
            colorStyle='neutral'
            className='lg:hidden'
          >
            Sign Up
          </Button>
          <IconBarsThin className='ml-2 w-5 h-5 lg:hidden' />
        </div>
      </div>
    </div>
  );
};

export default Header;
