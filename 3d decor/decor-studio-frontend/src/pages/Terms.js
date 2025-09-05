export default function Terms() {
  return (
    <div className="container">
      <h2 className="mb-30">Terms & Conditions</h2>

      <h3>Subscriptions</h3>
      <ul className="terms-list">
        <li>Weekly plan – €5/week – 50 template uses per billing period</li>
        <li>Monthly plan – €15/month – 200 template uses per billing period</li>
        <li>Yearly plan – €150/year – 1000 template uses per billing period</li>
      </ul>

      <h3>Template Usage</h3>
      <p>
        Each click on “View in 3D” counts as one use. Remaining uses are displayed on your dashboard.  
        Unused credits do not roll over to the next period.
      </p>

      <h3>Refunds</h3>
      <p>
        All payments are final.They can not be cancelled. 
      </p>
    </div>
  )
}

