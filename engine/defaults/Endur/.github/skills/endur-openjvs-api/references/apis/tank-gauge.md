# TankGauge

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TankGauge extends java.lang.Object`

Inventory Forecast System Tank Gauge

## Constructors

### `TankGauge`

```java
public TankGauge()
```

No description documented.

## Methods

### `setTankGaugeReadings`

```java
public static int setTankGaugeReadings( Table TankGaugeReadings) throws OException
```

Will set the Tank Gauge Readings in tank gauge table. Units of measures are converted and applied to the qunatities to be saved in the tank gauge table. MINIMUM_SYSTEM_VERSION: V10R2 SECURITY: Security Privilege 1000201 - 'Save IFS Tank Gauge Data' is required

**Parameters**
- TankGaugeReadings - Tank Gauge Readings is a table with columns: Tank Id (int) Product Id (int) Measure Group Id (int) Unit of Measure (int) Date as julian (int) Quantity (double)

**Returns:** OLF_RETURN_SUCCEED on success

**Throws**
- OException - An OException will be thrown on error. The following validations are done and will generate an error if conditons are not met. 1) The TankGaugeReadings Table must be valid and have data 2) 6 column table. Expected columns are: tank id(int), product id (int), measure_group_id (int), unit of measure(int), date (int ) (ie, Julian date), and quantity (double). The column name do not matter, just the positions. 3)Tank id must be supplied and be a valid tank. 4)Product id must be supplied and be a valid IDX_SUBGROUP Table id. 5) Measure group can be none -ie, 0 but if supplied must be an active measure group id. 6) unit of measure must be a valid unit of measure for unit types Volume or Energy 7) date (julian) cannot be 0 or greater than current system date 8) quantity cannot be less than 0.0.

**AvsFunction:** IFS_SetTankGaugeReadings

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.TankGauge; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class TestGauges implements IScript { public void execute(IContainerContext context) throws OException { int tankDate = 0; Table tankReadings = TankGauge.createTankGaugeReadingsTable(); tankDate = OCalendar.parseString("1/1/2010"); tankReadings.addRow(); int rows = tankReadings.getNumRows(); tankReadings.setInt("tank_id", rows,20001); tankReadings.setInt("product_id", rows, 253 ); tankReadings.setInt("measure_group_id",rows, 20025); tankReadings.setInt("uom", rows, 13); tankReadings.setInt("tank_date",rows, tankDate); tankReadings.setDouble("quantity", rows, 90.0 ); tankReadings.addRow(); rows = tankReadings.getNumRows(); tankDate = OCalendar.parseString("1/5/2010"); tankReadings.setInt("tank_id", rows,20002); tankReadings.setInt("product_id", rows, 1 ); tankReadings.setInt("measure_group_id",rows, 20005); tankReadings.setInt("uom", rows, 4); tankReadings.setInt("tank_date",rows, tankDate); tankReadings.setDouble("quantity", rows, 60.0 ); tankReadings.addRow(); rows = tankReadings.getNumRows(); tankReadings.setInt("tank_id", rows,20001); tankReadings.setInt("product_id", rows, 253 ); tankReadings.setInt("measure_group_id",rows, 20025); tankReadings.setInt("uom", rows, 54); tankDate = OCalendar.parseString("12/1/2009"); tankReadings.setInt("tank_date",rows, tankDate); tankReadings.setDouble("quantity", rows, 80.0 ); TankGauge.setTankGaugeReadings(tankReadings); } }

### `createTankGaugeReadingsTable`

```java
public static Table createTankGaugeReadingsTable() throws OException
```

This method will create the table structure for the tank gauge readings table that can be input to setTankGaugeReadings MINIMUM_SYSTEM_VERSION: V12

**Returns:** Returns TablePtr on Success and NULL otherwise

**Throws**
- OException

**AvsFunction:** IFS_TankGaugeCreateReadingsTable

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.TankGauge; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class TestGauges implements IScript { public void execute(IContainerContext context) throws OException { int tankDate = 0; Table tankReadings = TankGauge.createTankGaugeReadingsTable(); tankDate = OCalendar.parseString("1/1/2010"); tankReadings.addRow(); int rows = tankReadings.getNumRows(); tankReadings.setInt("tank_id", rows,20001); tankReadings.setInt("product_id", rows, 253 ); tankReadings.setInt("measure_group_id",rows, 20025); tankReadings.setInt("uom", rows, 13); tankReadings.setInt("tank_date",rows, tankDate); tankReadings.setDouble("quantity", rows, 90.0 ); tankReadings.addRow(); rows = tankReadings.getNumRows(); tankDate = OCalendar.parseString("1/5/2010"); tankReadings.setInt("tank_id", rows,20002); tankReadings.setInt("product_id", rows, 1 ); tankReadings.setInt("measure_group_id",rows, 20005); tankReadings.setInt("uom", rows, 4); tankReadings.setInt("tank_date",rows, tankDate); tankReadings.setDouble("quantity", rows, 60.0 ); tankReadings.addRow(); rows = tankReadings.getNumRows(); tankReadings.setInt("tank_id", rows,20001); tankReadings.setInt("product_id", rows, 253 ); tankReadings.setInt("measure_group_id",rows, 20025); tankReadings.setInt("uom", rows, 54); tankDate = OCalendar.parseString("12/1/2009"); tankReadings.setInt("tank_date",rows, tankDate); tankReadings.setDouble("quantity", rows, 80.0 ); TankGauge.setTankGaugeReadings(tankReadings); } }

## Source examples

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.TankGauge; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class TestGauges implements IScript { public void execute(IContainerContext context) throws OException { int tankDate = 0; Table tankReadings = TankGauge.createTankGaugeReadingsTable(); tankDate = OCalendar.parseString("1/1/2010"); tankReadings.addRow(); int rows = tankReadings.getNumRows(); tankReadings.setInt("tank_id", rows,20001); tankReadings.setInt("product_id", rows, 253 ); tankReadings.setInt("measure_group_id",rows, 20025); tankReadings.setInt("uom", rows, 13); tankReadings.setInt("tank_date",rows, tankDate); tankReadings.setDouble("quantity", rows, 90.0 ); tankReadings.addRow(); rows = tankReadings.getNumRows(); tankDate = OCalendar.parseString("1/5/2010"); tankReadings.setInt("tank_id", rows,20002); tankReadings.setInt("product_id", rows, 1 ); tankReadings.setInt("measure_group_id",rows, 20005); tankReadings.setInt("uom", rows, 4); tankReadings.setInt("tank_date",rows, tankDate); tankReadings.setDouble("quantity", rows, 60.0 ); tankReadings.addRow(); rows = tankReadings.getNumRows(); tankReadings.setInt("tank_id", rows,20001); tankReadings.setInt("product_id", rows, 253 ); tankReadings.setInt("measure_group_id",rows, 20025); tankReadings.setInt("uom", rows, 54); tankDate = OCalendar.parseString("12/1/2009"); tankReadings.setInt("tank_date",rows, tankDate); tankReadings.setDouble("quantity", rows, 80.0 ); TankGauge.setTankGaugeReadings(tankReadings); } }
```

## Provenance

Embedded pages: `TankGauge.html`, `TankGauge_1.html`
