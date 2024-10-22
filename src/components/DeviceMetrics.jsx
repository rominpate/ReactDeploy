import { useState, useRef } from 'react';

// Imported styles:
import '../styles/DeviceMetrics.css';

function DeviceMetrics({dataFromDevice}){

    return (
        <div id='deviceMetrics'>
            {/* <p className='device-metrics-heading'>Device Metrics</p> */}
            <div className="device-metrics-content">
                <div className='cpu-load' >
                    <p>CPU Load:</p>
                    <p>{`${dataFromDevice.cpuLoad.cpuLoad}%`}</p>
                </div>
                <div className='run-time' >
                    <p>Runtime:</p>
                    <p>{dataFromDevice.RunTime.RunTime}</p>
                    
                </div>
                <div className='bandwidth' >
                    <p>- - - :</p>
                    <p>- - -</p>
                </div>

            </div>

        </div>
    )


}

export default DeviceMetrics;