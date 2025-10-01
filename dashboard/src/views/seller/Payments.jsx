import React, { forwardRef } from 'react';
import { MdCurrencyExchange, MdProductionQuantityLimits } from "react-icons/md";
import { FixedSizeList as List} from 'react-window';

function handleOnWheel({ deltaY}){
    console.log('handleOnWheel', deltaY)
}

const outerElementType = forwardRef((props, ref) => (
    <div ref={ref} onWheel={handleOnWheel} {...props}/>
))

const Payments = () => {
    const Row = ({ index, style }) => {
    return (
        <div style={style} className='flex text-sm text-white font-medium'>
            <div className='w-[25%] p-2 whitespace-nowrap'>{index + 1}</div>
            <div className='w-[25%] p-2 whitespace-nowrap'>$3434</div>
            <div className='w-[25%] p-2 whitespace-nowrap'>
                <span className='py-[1px] px-[5px] bg-[#e3d09d] text-blue-500 rounded-md text-sm'>Pending</span>
            </div>
            <div className='w-[25%] p-2 whitespace-nowrap'>25 Aug 2025</div>
        </div>
    );
};
    return (
        <div className='px-2 md:px-7 py-5'>
           <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-7 mb-5'>
                           <div className='flex justify-between items-center p-5 bg-[#f2e3d5] rounded-md gap-3'>
                               <div className='flex flex-col justify-start items-start text-[#5c5a5a]'>
                                   <h2 className='text-2xl font-bold'>$3434</h2>
                                   <span className='text-md font-normal'>Total Sales</span>
                               </div>
                               <div className='w-[40px] h-[47px] rounded-full bg-[#f27a1a] flex justify-center items-center text-xl'>
                                   <MdCurrencyExchange className='text-[#fae8e8] shadow-lg' /> 
                               </div> 
                           </div>
           
                           <div className='flex justify-between items-center p-5 bg-[#f2e3d5] rounded-md gap-3'>
                               <div className='flex flex-col justify-start items-start text-[#5c5a5a]'>
                                   <h2 className='text-2xl font-bold'>$650</h2>
                                   <span className='text-sm font-bold'>Available Amount</span>
                               </div>
                               <div className='w-[40px] h-[47px] rounded-full bg-[#f27a1a] flex justify-center items-center text-xl'>
                                   <MdCurrencyExchange className='text-[#fae8e8] shadow-lg' /> 
                               </div> 
                           </div>
           
                           <div className='flex justify-between items-center p-5 bg-[#f2e3d5] rounded-md gap-3'>
                               <div className='flex flex-col justify-start items-start text-[#5c5a5a]'>
                                   <h2 className='text-2xl font-bold'>$0</h2>
                                   <span className='text-sm font-bold'>Withdrawal Amount</span>
                               </div>
                               <div className='w-[40px] h-[47px] rounded-full bg-[#f27a1a] flex justify-center items-center text-xl'>
                                   <MdCurrencyExchange className='text-[#fae8e8] shadow-lg' /> 
                               </div> 
                           </div>
           
                           <div className='flex justify-between items-center p-5 bg-[#f2e3d5] rounded-md gap-3'>
                               <div className='flex flex-col justify-start items-start text-[#5c5a5a]'>
                                   <h2 className='text-2xl font-bold'>$0</h2>
                                   <span className='text-sm font-bold'>Pending Amount</span>
                               </div>
                               <div className='w-[40px] h-[47px] rounded-full bg-[#f27a1a] flex justify-center items-center text-xl'>
                                   <MdCurrencyExchange className='text-[#fae8e8] shadow-lg' /> 
                               </div> 
                           </div>
                       </div>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-2 pb-4'>
                    <div className='bg-[#c4772e] text-white rounded-md p-5'>
                        <h2 className='text-lg'>Send Request</h2>
                        <div className='pt-5 mb-5'>
                            <form>
                                <div className='flex gap-3 flex-nowrap items-center'>
                                    <input min='0' type="number"
                                    className='px-3 py-2 w-full md:w-[75%] focus:border-orange-500 outline-none bg-[#c4772e] border 
                                    border-orange-700 rounded-md text-white' name='amount'/>
                                    <button className='bg-red-500 hover:shadow-red-500/50 hover:shadow-md text-white rounded-md px-7 py-2'>
                                    Submit</button>
                                </div>
                            </form>
                        </div>
                        <div>
                            <h2 className='text-lg pb-4'>Pending Request</h2>

                            <div className='w-full overflow-x-auto'>
                                    <div className='flex bg-[#dedded] uppercase text-xs min-w-[340px] font-bold rounded-md'>
                                                        <div className='w-[25%] p-2'>No</div>
                                                        <div className='w-[25%] p-2'>Amount</div>
                                                        <div className='w-[25%] p-2'>Status</div>
                                                        <div className='w-[25%] p-2'>Date</div>
                                    </div>
                                                    {
                                                        <List style={{minWidth : '340px'}}
                                                        className='List'
                                                        height={350}
                                                        itemCount={10}
                                                        itemSize={35}
                                                        outerElementType={outerElementType}>
                                                        
                                                        {Row}
                            
                                                        </List>
                                                    }
                            </div>
                        </div>
                    </div>
                    <div className='bg-[#c4772e] text-white rounded-md p-5'>                        
                        <div>
                            <h2 className='text-lg pb-4'>Success WithDrawal</h2>

                            <div className='w-full overflow-x-auto'>
                                    <div className='flex bg-[#dedded] uppercase text-xs min-w-[340px] font-bold rounded-md'>
                                                        <div className='w-[25%] p-2'>No</div>
                                                        <div className='w-[25%] p-2'>Amount</div>
                                                        <div className='w-[25%] p-2'>Status</div>
                                                        <div className='w-[25%] p-2'>Date</div>
                                    </div>
                                                    {
                                                        <List style={{minWidth : '340px'}}
                                                        className='List'
                                                        height={350}
                                                        itemCount={10}
                                                        itemSize={35}
                                                        outerElementType={outerElementType}>
                                                        
                                                        {Row}
                            
                                                        </List>
                                                    }
                            </div>
                        </div>
                    </div>

                </div>
        </div>
    );
};

export default Payments;