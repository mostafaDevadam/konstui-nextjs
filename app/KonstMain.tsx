
"use client";

import { Block, Button, List, ListItem, Navbar, Page, Panel, Popover, } from 'konsta/react'
import "konsta/react/theme.css";
import { useRef, useState } from 'react';

const KonstMain = () => {

  const [anchorEl, setAnchorEl] = useState(null);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const menuButtonRef = useRef(null);



  // Open the menu
  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  // Close the menu
  const handleClose = () => {
    setAnchorEl(null);
  };

  const PopMenu =() => (
    <>
    {popoverOpen &&
        <Popover
          opened={popoverOpen}
          target={menuButtonRef.current} // 5. Pass the actual reference here
          onBackdropClick={() => setPopoverOpen(false)}
         
          className="!bg-white !text-black !shadow-xl !w-44 !rounded-md !overflow-hidden !border !border-gray-200 !absolute !right-3 !top-12"
        >
          <List className='border w-full flex flex-col gap-10 '>
            <ListItem
              title="Profile"
              link={false}  
              onClick={() => setPopoverOpen(false)}
              titleWrapClassName='text-xl'
               className="!bg-white !text-black !border-b !border-gray-100"
              linkClassName="!text-black"
            />
            <ListItem
              title="Settings"
               link={false}  
              onClick={() => setPopoverOpen(false)}
              titleWrapClassName='text-xl'
              className="!bg-white !text-black !border-b !border-gray-100"
              linkClassName="!text-black"

            />
            <ListItem
              title="Logout"
               link={false}  
              className="!text-red-500"
              onClick={() => setPopoverOpen(false)}
              titleWrapClassName='text-xl'
               className="!bg-white !text-black !border-b !border-gray-100"
              linkClassName="!text-black"
            />
          </List>
        </Popover>}
    </>

  )

  


  return (
     <div className="flex justify-center items-center min-h-screen bg-gray-100">
      {/* 
         1. Added a pure white background to the wrapper so the drawer
            doesn't show dark gray behind it when it slides.
      */}
      <div className="relative w-[340px] max-w-full h-auto shadow-lg rounded-lg overflow-hidden bg-white">

     
    <Page className='bg-white h-auto min-h-[655px] relative'>
      <Navbar
        title="My Mobile Web App"
        centerTitle={true}

        className="bg-orange-500 text-white px-2 py-5 text-center !relative"
        right={
          <Button
            ref={menuButtonRef} // 3. Attach the reference here
            onClick={() => setPopoverOpen(true)}
            className="!text-white !p-0 !relative"
            clear
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
            </svg>
          </Button>
        }

      >





      </Navbar>


      {/* Popover (The Dropdown Menu) */}
       <Panel
            side="right"
            opened={popoverOpen}
            onBackdropClick={() => setPopoverOpen(false)} // Close when clicking the gray backdrop
            className="!bg-white !w-64 !shadow-2xl"
          >
            {/* The content inside the drawer */}
            <div className="p-4 h-full bg-white">
              <div className="text-lg font-bold mb-4 text-gray-800 border-b pb-2">
                Menu
              </div>
              <List className="!m-0 !bg-white">
                <ListItem
                  title="Profile"
                  onClick={() => setPopoverOpen(false)}
                  className="!bg-white !text-black border-b border-gray-100"
                />
                <ListItem
                  title="Settings"
                  onClick={() => setPopoverOpen(false)}
                  className="!bg-white !text-black border-b border-gray-100"
                />
                <ListItem
                  title="Logout"
                  onClick={() => setPopoverOpen(false)}
                  className="!bg-white !text-red-500 border-b border-gray-100"
                />
              </List>
            </div>
          </Panel>
      




      <Block>
        
        <Button large className="w-full bg-[#4b6085] text-white">Click Me</Button>
      </Block>
    </Page> 
    
    </div>
    </div>
  )
}

export default KonstMain


