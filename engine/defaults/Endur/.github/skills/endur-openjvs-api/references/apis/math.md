# Math

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Math extends MathBase`

This class provides some math functions and some generators for random numbers and strings. In the case where Java contains a similar class it is recommend that you use the Java methods for the sake of performance.

## Constructors

### `Math`

```java
public Math()
```

No description documented.

## Methods

### `mathCalcCompoundedRate`

```java
public static double mathCalcCompoundedRate(double rate, int comp_period, int pymt_period, int yld_basis) throws OException
```

Calculate the annual compounded rate. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- rate - the trade rate
- comp_period - the trade compounding period in days (i.e. 90 for 3m)
- pymt_period - the trade payment period in days (i.e. 30 for 1m)
- yld_basis - the system id for a yield basis (i.e. 0 = Act/Act,...)

**Throws**
- OException

**AvsFunction:** calc_compounded_rate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int compDays, pymtRate, yld; double tradeRate, cmpRate; tradeRate = 7.0; compDays = 90; pymtRate = 30; yld = 0; cmpRate = Math.mathCalcCompoundedRate(tradeRate, compDays, pymtRate, yld); OConsole.oprint("\nCompounded Rate: " + cmpRate); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int compDays, pymtRate, yld; double tradeRate, cmpRate; tradeRate = 7.0; compDays = 90; pymtRate = 30; yld = 0; cmpRate = Math.mathCalcCompoundedRate(tradeRate, compDays, pymtRate, yld); OConsole.oprint("\nCompounded Rate: " + cmpRate); } }
```

## Provenance

Embedded pages: `Math.html`, `Math_1.html`
