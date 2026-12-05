const express = require('express')
const router = express.Router()

// Sample data (will be replaced by real data later)
const salesData = [
  { month: '2020-01', region: 'West', total_sales: 16253746 },
  { month: '2020-02', region: 'West', total_sales: 14997988 },
  { month: '2020-03', region: 'West', total_sales: 17660577 },
  { month: '2020-03', region: 'South', total_sales: 13860565 },
  { month: '2020-03', region: 'South', total_sales: 16879138 },
  { month: '2020-03', region: 'South', total_sales: 17863415 },
]

//GET/api/sales
router.get('/', (req, res)=>{
    res.status(200).json({
        success:true,
        message: 'Sales route is working',
        count: salesData.length,
        data: salesData,
    })
})

//GET /api/sales/:region
router.get('/:region', (req, res)=>{
    const region = req.params.region.toLowerCase()

    const result = salesData.filter((row) => row.region.toLowerCase() === region)

    if(result.length === 0){
        return res.status(404).json({
            success: false,
            message: `No sales data found for region: ${req.params.region}`,
        })
    }
    res.status(200).json({
        success: true,
        message: `Sales data for region: ${req.params.region}`,
        count: result.length,
        data: result,
    })
})

module.exports = router