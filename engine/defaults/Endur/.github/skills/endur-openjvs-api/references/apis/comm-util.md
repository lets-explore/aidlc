# CommUtil

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CommUtil extends java.lang.Object`

This class provides different utility functions such as routines to check features like commodity scheduling is licensed.

## Constructors

### `CommUtil`

```java
public CommUtil()
```

No description documented.

## Methods

### `isCommoditySchedulingLicensed`

```java
public static int isCommoditySchedulingLicensed() throws OException
```

Static method returns TRUE when scheduling feature enabled, FALSE otherwise. MINIMUM_SYSTEM_VERSION: V11

**Returns:** TRUE / FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_isCommoditySchedulingLicensed

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isCommoditySchedulingLicensed() != 0) OConsole.print("Commodity scheduling is licensed"); else OConsole.print("Commodity scheduling is not licensed"); } };

### `isGasSchedulingLicensed`

```java
public static int isGasSchedulingLicensed() throws OException
```

Static method returns TRUE when Gas scheduling feature enabled, FALSE otherwise. MINIMUM_SYSTEM_VERSION: V11

**Returns:** TRUE / FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_isGasSchedulingLicensed

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isGasSchedulingLicensed() != 0) OConsole.print("Commodity Gas scheduling is licensed"); else OConsole.print("Commodity Gas scheduling is not licensed"); } };

### `isIfsLicensed`

```java
@Deprecated public static int isIfsLicensed() throws OException
```

Deprecated.

**Returns:** TRUE / FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_isIfsLicensed

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isIfsLicensed() != 0) OConsole.print("IFS is licensed"); else OConsole.print("IFS is not licensed"); } };

### `isGasSchedulingOnSystemLicensed`

```java
public static int isGasSchedulingOnSystemLicensed() throws OException
```

Static method returns TRUE when Gas scheduling on system is licensed, FALSE otherwise. MINIMUM_SYSTEM_VERSION: V11

**Returns:** TRUE / FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_isGasSchedulingOnSystemLicensed

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isGasSchedulingOnSystemLicensed() != 0) OConsole.print("Gas scheduling on system is licensed"); else OConsole.print("Gas scheduling on system is not licensed"); } };

### `isProducerServicesIsLicensed`

```java
public static int isProducerServicesIsLicensed() throws OException
```

Static method returns TRUE when producer service is licensed, FALSE otherwise. MINIMUM_SYSTEM_VERSION: V11

**Returns:** TRUE / FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_isProducerServicesIsLicensed

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isProducerServicesIsLicensed() != 0) OConsole.print("Producer service is licensed"); else OConsole.print("Producer service is not licensed"); } };

### `isHourlyGasSchedulingIsLicensed`

```java
public static int isHourlyGasSchedulingIsLicensed() throws OException
```

Static method returns TRUE when hourly Gas scheduling is licensed, FALSE otherwise. MINIMUM_SYSTEM_VERSION: V11

**Returns:** TRUE / FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_isHourlyGasSchedulingIsLicensed

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isProducerServicesIsLicensed() != 0) OConsole.print("Hourly Gas Scheduling is licensed"); else OConsole.print("Hourly Gas Scheduling is not licensed"); } };

### `isParcelPriceAdjLevelLicensed`

```java
@Deprecated public static int isParcelPriceAdjLevelLicensed() throws OException
```

Deprecated.

**Returns:** TRUE / FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_isParcelPriceAdjLevelLicensed

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isParcelPriceAdjLevelLicensed() != 0) OConsole.print("Parcel Pricing is licensed"); else OConsole.print("Parcel Pricing is not licensed"); } };

### `isCargoManagementLicensed`

```java
@Deprecated public static int isCargoManagementLicensed() throws OException
```

Deprecated.

**Returns:** TRUE/FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_isCargoManagementLicensed

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isCargoManagementLicensed() != 0) OConsole.print("Cargo Management is licensed"); else OConsole.print("Cargo Management is not licensed"); } };

### `isParcelTradingOptionalityLicensed`

```java
@Deprecated public static int isParcelTradingOptionalityLicensed() throws OException
```

Deprecated.

**Returns:** TRUE / FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_isParcelTradingOptionalityLicensed

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isParcelTradingOptionalityLicensed() != 0) OConsole.print("Parcel Trading Optionality is licensed"); else OConsole.print("Parcel Trading Optionality is not licensed"); } };

### `isDataSeriesLicensedAndAvailable`

```java
public static int isDataSeriesLicensedAndAvailable() throws OException
```

Static method returns TRUE when Data Series functionality is licensed and available in the build, FALSE otherwise. MINIMUM_SYSTEM_VERSION: V11

**Returns:** TRUE / FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_DATA_SERIES_IsLicensedAndAvailable

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isDataSeriesLicensedAndAvailable() != 0) OConsole.print("Data Series is licensed"); else OConsole.print("Data Series is not licensed"); } };

### `isRecommendedPathsLicensed`

```java
public static int isRecommendedPathsLicensed() throws OException
```

Static method returns TRUE when Machine Learning for gMotion is licensed, FALSE otherwise. MINIMUM_SYSTEM_VERSION: V19

**Returns:** TRUE / FALSE

**Throws**
- OException

**AvsFunction:** SCRIPT_isRecommendedPathsLicensed

**Example:** import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isRecommendedPathsLicensed() != 0) OConsole.print("Machine Learning for gMotion is licensed"); else OConsole.print("Machine Learning for gMotion is not licensed"); } };

## Source examples

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isCommoditySchedulingLicensed() != 0) OConsole.print("Commodity scheduling is licensed"); else OConsole.print("Commodity scheduling is not licensed"); } };
```

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isGasSchedulingLicensed() != 0) OConsole.print("Commodity Gas scheduling is licensed"); else OConsole.print("Commodity Gas scheduling is not licensed"); } };
```

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isIfsLicensed() != 0) OConsole.print("IFS is licensed"); else OConsole.print("IFS is not licensed"); } };
```

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isGasSchedulingOnSystemLicensed() != 0) OConsole.print("Gas scheduling on system is licensed"); else OConsole.print("Gas scheduling on system is not licensed"); } };
```

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isProducerServicesIsLicensed() != 0) OConsole.print("Producer service is licensed"); else OConsole.print("Producer service is not licensed"); } };
```

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isProducerServicesIsLicensed() != 0) OConsole.print("Hourly Gas Scheduling is licensed"); else OConsole.print("Hourly Gas Scheduling is not licensed"); } };
```

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isParcelPriceAdjLevelLicensed() != 0) OConsole.print("Parcel Pricing is licensed"); else OConsole.print("Parcel Pricing is not licensed"); } };
```

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isCargoManagementLicensed() != 0) OConsole.print("Cargo Management is licensed"); else OConsole.print("Cargo Management is not licensed"); } };
```

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isParcelTradingOptionalityLicensed() != 0) OConsole.print("Parcel Trading Optionality is licensed"); else OConsole.print("Parcel Trading Optionality is not licensed"); } };
```

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isDataSeriesLicensedAndAvailable() != 0) OConsole.print("Data Series is licensed"); else OConsole.print("Data Series is not licensed"); } };
```

```java
import com.olf.openjvs.CommUtil; public class test implements IScript { public void execute(IContainerContext context) throws OException { if(CommUtil.isRecommendedPathsLicensed() != 0) OConsole.print("Machine Learning for gMotion is licensed"); else OConsole.print("Machine Learning for gMotion is not licensed"); } };
```

## Provenance

Embedded pages: `CommUtil.html`, `CommUtil_1.html`
