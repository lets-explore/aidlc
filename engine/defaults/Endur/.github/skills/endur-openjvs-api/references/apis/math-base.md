# MathBase

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class MathBase extends java.lang.Object`

This class provides some math functions and some generators for random numbers and strings

## Constructors

### `MathBase`

```java
public MathBase()
```

No description documented.

## Methods

### `abs`

```java
public static double abs(double d) throws OException
```

Calculate the absolute value of an integer. Corresponding MATH_abs function exposed to VB Toolkit. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - an integer value

**Throws**
- OException

**AvsFunction:** SCRIPT_fabs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int iValue = -4; double dValue = -5.0; OConsole.oprint("\nAbsolute value of [" + iValue + "] is [" + MathBase.abs(iValue) + "]"); OConsole.oprint("\nAbsolute value of [" + dValue + "] is [" + MathBase.abs(dValue) + "]"); } }

### `abs`

```java
public static int abs(int i) throws OException
```

Calculate the absolute value of a double value. Corresponding MATH_fabs function is exposed to VB Toolkit. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- i - a double value

**Throws**
- OException

**AvsFunction:** SCRIPT_abs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int iValue = -4; double dValue = -5.0; OConsole.oprint("\nAbsolute value of [" + iValue + "] is [" + MathBase.abs(iValue) + "]"); OConsole.oprint("\nAbsolute value of [" + dValue + "] is [" + MathBase.abs(dValue) + "]"); } }

### `rngSetSeed`

```java
public static void rngSetSeed() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** RNG_SetSeed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int random_integer; double random_double; String random_string; MathBase.rngSetSeed(); random_integer = MathBase.rngInt(); random_double = MathBase.rngDouble(); random_string = MathBase.rngString(5); // 5 Character String } }

### `rngSetSeed`

```java
public static void rngSetSeed(int seed) throws OException
```

Sets the seed for a random generator. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- seed - (optional, default=0) A random number generation seed.

**Throws**
- OException

**AvsFunction:** RNG_SetSeed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int random_integer; double random_double; String random_string; MathBase.rngSetSeed(500); random_integer = MathBase.rngInt(); random_double = MathBase.rngDouble(); random_string = MathBase.rngString(5); // 5 Character String } }

### `rngInt`

```java
public static int rngInt() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** RNG_Int

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int RandomInt; RandomInt = MathBase.rngInt(); OConsole.oprint ("\n" + RandomInt); } }

### `rngInt`

```java
public static int rngInt(int a) throws OException
```

Returns a randomly generated integer value. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - (optional, default=0) A random number generation seed.

**Throws**
- OException

**AvsFunction:** RNG_Int

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int RandomInt; RandomInt = MathBase.rngInt(500); OConsole.oprint ("\n" + RandomInt); } }

### `rngDouble`

```java
public static double rngDouble() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** RNG_Double

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double DblRandom; DblRandom = MathBase.rngDouble(); OConsole.oprint ("\n" + DblRandom); } }

### `rngDouble`

```java
public static double rngDouble(int a) throws OException
```

Returns a randomly generated floating point value. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - (optional, default=0) A random number generation seed.

**Throws**
- OException

**AvsFunction:** RNG_Double

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double DblRandom; DblRandom = MathBase.rngDouble(500); OConsole.oprint ("\n" + DblRandom); } }

### `rngString`

```java
public static java.lang.String rngString() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** RNG_String

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String RandomString; RandomString = MathBase.rngString(); OConsole.oprint ("\n" + RandomString); } }

### `rngString`

```java
public static java.lang.String rngString(int len) throws OException
```

Returns a randomly generated character string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- len - (optional, default=10) The length of the string to be returned. If omitted, the returned string will have 10 characters.

**Throws**
- OException

**AvsFunction:** RNG_String

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String RandomString; RandomString = MathBase.rngString(7); OConsole.oprint ("\n" + RandomString); } }

### `normalinverse`

```java
public static double normalinverse(double x) throws OException
```

This function returns the value of the inverse cumulative normal distribution. The exact precision of the function is dependent on variable factors. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- x - The value for which the inverse is to be returned. x must be a real number that is greater than 0 and less than 1.

**Throws**
- OException

**AvsFunction:** normal_inverse

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find the inverse cumulative normal corresponding to the 5% or .05 percentile in the normal distribution: //-1.64554865 = MathBase.normalinverse(.05) //The 5% percentile or 95% confidence level corresponds to -1.64554865 standard deviations in the normal distribution.. double result; result = MathBase.normalinverse(.05); OConsole.oprint (result); } }

### `mathLinearInterp`

```java
public static double mathLinearInterp(int d1, int d2, int d3, double v1, double v3) throws OException
```

Interpolate between two points using linear interpolation (x-axis is an integer, i.e. a Julian date and the y-axis is a double, i.e. discount factor). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d1 - the x-coordinate of point 1
- d2 - the x-coordinate of point 2 (This is the point being interpolated, which lies between points 1 and 3 on a line.)
- d3 - the x-coordinate of point 3
- v1 - the y-coordinate of point 1
- v3 - the y-coordinate of point 3

**Throws**
- OException

**AvsFunction:** linear_interp

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following script interpolates where the double y2 would occur, corresponding //to the (middle) Julian date of 37550. The result is 4.5 int x1 = 37500, x2 = 37550, x3 = 37800; double y1 = 4.0, y3 = 7.0, result; result = MathBase.mathLinearInterp(x1, x2, x3, y1, y3); OConsole.oprint ("\n" + result); } }

### `mathLogLinearInterp`

```java
public static double mathLogLinearInterp(int d1, int d2, int d3, double v1, double v3) throws OException
```

Interpolate between two points using log-linear interpolation. (x-axis is an integer, i.e. a Julian date and the y-axis is a double, i.e. discount factor). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d1 - the x-coordinate of point 1
- d2 - the x-coordinate of point 2 (This is the point being interpolated, which lies between points 1 and 3 on a line.)
- d3 - the x-coordinate of point 3
- v1 - the y-coordinate of point 1
- v3 - the y-coordinate of point 3

**Throws**
- OException

**AvsFunction:** loglinear_interp

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following script interpolates, using a log-linear method, //where the double y2 would occur, corresponding //to the (middle) Julian date of 37550. The result is 4.39102. int x1 = 37500, x2 = 37550, x3 = 37800; double y1 = 4.0, y3 = 7.0, result; result = MathBase.mathLogLinearInterp(x1, x2, x3, y1, y3); OConsole.oprint ("\n" + result); } }

### `iif`

```java
public static double iif(int condition, double true_value, double false_value) throws OException
```

Evaluates the given Boolean expression and returns false_value if the result is zero (0), else returns true_value. The Boolean expression must result in an integer value. May be used as a double argument of another function instead of having two conditional calls to that function. May be used as an alternative to the if {...} else {...} construction. Relies on boolean expression result being converted to an integer which can be accomplished by following it with (?1:0). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- condition - A boolean expression that results in an integer value.
- true_value - The value to be returned if condition=a non-zero value.
- false_value - The value to be returned if condition=0.

**Throws**
- OException

**AvsFunction:** ifelse

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\niif((4 < 3)?1:0, 4, 3) is " + MathBase.iif((4 < 3)?1:0, 4.0, 3.0) + "\n"); } }

### `avg`

```java
public static double avg(double a, double b) throws OException
```

Calculates the average of two values. Corresponding avg2 function is exposed to VB Toolkit. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.

**Throws**
- OException

**AvsFunction:** avg2

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double a, b, average; a = 100.0; b = 50.0; average = MathBase.avg(a, b); OConsole.oprint("\nThe Average of {" + a + ", " + b + "} is " + average); } }

### `avg`

```java
public static double avg(double a, double b, double c) throws OException
```

Calculates the average of three values. Corresponding function avg3 is exposed to VB Toolkit. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.

**Throws**
- OException

**AvsFunction:** avg3

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double a, b, c, average; a = 100.0; b = 50.0; c = 75.0; average = MathBase.avg(a, b, c); OConsole.oprint("\nThe Average of {" + a + ", " + b + ", " + c + "} is " + average); } }

### `avg`

```java
public static double avg(double a, double b, double c, double d) throws OException
```

Calculates the average of four values. Corresponding function avg4 is exposed to VB Toolkit. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.
- d - A double value.

**Throws**
- OException

**AvsFunction:** avg4

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double a, b, c, d, average; a = 100.0; b = 50.0; c = 75.0; d = 87.0; average = MathBase.avg(a, b, c, d); OConsole.oprint("\nThe Average of {" + a + ", " + b + ", " + c + ", " + d + "} is " + average); } }

### `avg`

```java
public static double avg(double a, double b, double c, double d, double e) throws OException
```

Calculates the average of five values. Corresponding function avg5 is exposed to VB Toolkit. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.
- d - A double value.
- e - A double value.

**Throws**
- OException

**AvsFunction:** avg5

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double a, b, c, d, e, average; a = 100.0; b = 50.0; c = 75.0; d = 87.0; e = 75.0; average = MathBase.avg(a, b, c, d, e); OConsole.oprint("\nThe Average of {" + a + ", " + b + ", " + c + ", " + d + ", " + e + "} is " + average); } }

### `avg`

```java
public static double avg(double a, double b, double c, double d, double e, double f) throws OException
```

Calculates the average of six values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.
- d - A double value.
- e - A double value.
- f - A double value.

**Throws**
- OException

**AvsFunction:** avg6

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double a, b, c, d, e, f, average; a = 100.0; b = 50.0; c = 75.0; d = 87.0; e = 75.0; f = 200.0; average = MathBase.avg(a, b, c, d, e, f); OConsole.oprint("\nThe Average of {" + a + ", " + b + ", " + c + ", " + d + ", " + e + ", " + f + "} is " + average); } }

### `min`

```java
public static double min(double a, double b) throws OException
```

Returns the minimum of two values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.

**Throws**
- OException

**AvsFunction:** min2

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double num_one, num_two, least; num_one = 100; num_two = 90; least = MathBase.min(num_one, num_two); OConsole.oprint (num_two); } }

### `min`

```java
public static double min(double a, double b, double c) throws OException
```

Returns the minimum of three values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.

**Throws**
- OException

**AvsFunction:** min3

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double num_one, num_two, num_three, least; num_one = 100; num_two = 90; num_three = 80; least = MathBase.min(num_one, num_two, num_three); OConsole.oprint (least); } }

### `min`

```java
public static double min(double a, double b, double c, double d) throws OException
```

Returns the minimum of four values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.
- d - A double value.

**Throws**
- OException

**AvsFunction:** min4

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double num_one, num_two, num_three, num_four, least; num_one = 100; num_two = 90; num_three = 80; num_four = 70; least = MathBase.min(num_one, num_two, num_three, num_four); OConsole.oprint (least); } }

### `min`

```java
public static double min(double a, double b, double c, double d, double e) throws OException
```

Returns the minimum of five values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.
- d - A double value.
- e - A double value.

**Throws**
- OException

**AvsFunction:** min5

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double num_one, num_two, num_three, num_four, num_five, least; num_one = 100; num_two = 90; num_three = 80; num_four = 70; num_five = 60; least = MathBase.min(num_one, num_two, num_three, num_four, num_five); OConsole.oprint (least); } }

### `min`

```java
public static double min(double a, double b, double c, double d, double e, double f) throws OException
```

Returns the minimum of six values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.
- d - A double value.
- e - A double value.
- f - A double value.

**Throws**
- OException

**AvsFunction:** min6

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double num_one, num_two, num_three, num_four, num_five, num_six, least; num_one = 100; num_two = 90; num_three = 80; num_four = 70; num_five = 60; num_six = 50; least = MathBase.min(num_one, num_two, num_three, num_four, num_five, num_six); OConsole.oprint (least); } }

### `max`

```java
public static double max(double a, double b) throws OException
```

Returns the maximum of two double values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.

**Throws**
- OException

**AvsFunction:** max2

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double double_one, double_two, double_greater; double_one = 1.4731; double_two = 2.4731; double_greater = MathBase.max(double_one, double_two); OConsole.oprint (double_greater); } }

### `max`

```java
public static double max(double a, double b, double c) throws OException
```

Returns the maximum of three values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.

**Throws**
- OException

**AvsFunction:** max3

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double double_one, double_two, double_three, double_greater; double_one = 1.4731; double_two = 2.4737; double_three = -46.2; double_greater = MathBase.max(double_one, double_two, double_three); OConsole.oprint (double_greater); } }

### `max`

```java
public static double max(double a, double b, double c, double d) throws OException
```

Returns the maximum of four values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.
- d - A double value.

**Throws**
- OException

**AvsFunction:** max4

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double double_one, double_two, double_three, double_four, double_greater; double_one = 1.4731; double_two = 2.4737; double_three = -46.2; double_four = 155.55; double_greater = MathBase.max(double_one, double_two, double_three, double_four); OConsole.oprint (double_greater); } }

### `max`

```java
public static double max(double a, double b, double c, double d, double e) throws OException
```

Returns the maximum of five values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.
- d - A double value.
- e - A double value.

**Throws**
- OException

**AvsFunction:** max5

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double double_one, double_two, double_three, double_four, double_five, double_greater; double_one = 1.4731; double_two = 2.4737; double_three = -46.2; double_four = 144.55; double_five = 246.2; double_greater = MathBase.max(double_one, double_two, double_three, double_four, double_five); OConsole.oprint (double_greater); } }

### `max`

```java
public static double max(double a, double b, double c, double d, double e, double f) throws OException
```

Returns the maximum of six values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - A double value.
- b - A double value.
- c - A double value.
- d - A double value.
- e - A double value.
- f - A double value.

**Throws**
- OException

**AvsFunction:** max6

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double double_one, double_two, double_three, double_four, double_five, double_six, double_greater; double_one = 1.4731; double_two = 2.4737; double_three = -46.2; double_four = 144.55; double_five = 246.2; double_six = 247.2; double_greater = MathBase.max(double_one, double_two, double_three, double_four, double_five, double_six); OConsole.oprint (double_greater); } }

### `round`

```java
public static double round(double value) throws OException
```

Returns a double value rounded to the 'precision' number of decimal places. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - The double value to be truncated.

**Throws**
- OException

**AvsFunction:** SCRIPT_round

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dval, rval; dval = 1.234567; rval = MathBase.round(dval, 3); OConsole.oprint("\nOriginal double: "); OConsole.oprint(dval); OConsole.oprint("\nRounded to 0 (default) decimal places: "); OConsole.oprint(rval); } }

### `round`

```java
public static double round(double value, int prec) throws OException
```

Returns a double value rounded to the 'precision' number of decimal places. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - The double value to be truncated.
- prec - The number of decimal places to be retained. (precision)

**Throws**
- OException

**AvsFunction:** SCRIPT_round

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dval, rval; dval = 1.234567; rval = MathBase.round(dval, 3); OConsole.oprint("\nOriginal double: "); OConsole.oprint(dval); OConsole.oprint("\nRounded to 3 decimal places: "); OConsole.oprint(rval); } }

### `round`

```java
public static double round(double value, int prec, int round_type) throws OException
```

Returns a double value rounded to the 'precision' number of decimal places. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - The double value to be truncated.
- prec - The number of decimal places to be retained. (precision)
- round_type - ROUND_NEAREST_UP = 0, ROUND = 0, ROUND_DOWN = 1, TRUNCATE = 1, ROUND_NONE = 2, ROUND_UP = 3, ROUND_NEAREST_DOWN = 4

**Throws**
- OException - Exposed to OpenJVS only. It will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_round

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dval, rval; dval = 1.234567; rval = MathBase.round(dval, 3, 3); OConsole.oprint("\nOriginal double: "); OConsole.oprint(dval); OConsole.oprint("\nRounded down to 3 decimal places: "); OConsole.oprint(rval); } }

### `truncate`

```java
public static double truncate(double value) throws OException
```

Truncates a double value to the specified number of decimal places. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - The double value to be truncated.

**Throws**
- OException

**AvsFunction:** SCRIPT_truncate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This script creates a double value, and then truncates it, removing any numbers that //are 3 or more places to the right of the decimal point. double dbl_to_truncate, truncated_dbl; dbl_to_truncate = 5.559999999; truncated_dbl = MathBase.truncate(dbl_to_truncate); OConsole.oprint ("\nBefore truncation: " + dbl_to_truncate); OConsole.oprint ("\nAfter truncation: " + truncated_dbl); } }

### `truncate`

```java
public static double truncate(double value, int prec) throws OException
```

Truncates a double value to the specified number of decimal places. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - The double value to be truncated.
- prec - The number of decimal places to be retained. (precision)

**Throws**
- OException - Exposed to OpenJVS only. It will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_truncate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This script creates a double value, and then truncates it, removing any numbers that //are 3 or more places to the right of the decimal point. double dbl_to_truncate, truncated_dbl; dbl_to_truncate = 5.559999999; truncated_dbl = MathBase.truncate(dbl_to_truncate, 2); OConsole.oprint ("\nBefore truncation: " + dbl_to_truncate); OConsole.oprint ("\nAfter truncation: " + truncated_dbl); } }

### `mathPower`

```java
public static double mathPower(double a, double b) throws OException
```

Raise a number to an exponent. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - double , the number
- b - double , the exponent

**Throws**
- OException

**AvsFunction:** MATH_Power

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following example yields the result of 3 to the 4th //power (the actual result is 81). double result, a, b; a = 3; b = 4; result = MathBase.mathPower(a, b); OConsole.oprint ("\n" + result); } }

### `mathExp`

```java
public static double mathExp(double a) throws OException
```

Computes the input's exponential value. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - an input value

**Throws**
- OException

**AvsFunction:** MATH_Exp

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = Util.NULL_TABLE; double value; for (int row = 1; row <= t.getNumRows(); row++){ value = t.getDouble(5, row); value = MathBase.mathExp(value); t.setDouble(5, row, value); } } }

### `mathLog`

```java
public static double mathLog(double a) throws OException
```

Computes the input value's natural logarithm. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - an input value

**Throws**
- OException

**AvsFunction:** MATH_Log

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = Util.NULL_TABLE; double value; for (int row = 1; row <= t .getNumRows(); row++){ value = t.getDouble(5, row); value = MathBase.mathLog(value); t.setDouble(5, row, value); } } }

### `mathLog10`

```java
public static double mathLog10(double a) throws OException
```

Computes the input value's base 10 logarithm. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- a - an input value.

**Throws**
- OException

**AvsFunction:** MATH_Log10

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = Util.NULL_TABLE; double value; for (int row = 1; row <= t .getNumRows(); row++){ value = t.getDouble(5, row); value = MathBase.mathLog10(value); t.setDouble(5, row, value); } } }

### `mathNormal`

```java
public static double mathNormal(double x) throws OException
```

Given a number, returns normal distribution value. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- x - double , double number

**Throws**
- OException

**AvsFunction:** Normal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double x = .5, y; y = MathBase.mathNormal(x); } }

### `doubleToInt`

```java
public static int doubleToInt(double d) throws OException
```

Returns the integer portion of a double value. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - A double value.

**Throws**
- OException

**AvsFunction:** SCRIPT_DoubleToInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dA; int iA; dA = 100.5043; iA = MathBase.doubleToInt(dA); OConsole.oprint("\nThe Integer value of " + dA + " is " + iA); } }

### `intToDouble`

```java
public static double intToDouble(int i) throws OException
```

Converts an integer value to its equivalent double value. Rarely used. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- i - the integer value to be converted

**Throws**
- OException

**AvsFunction:** SCRIPT_IntToDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ival = 1; OConsole.oprint("\nIntToDouble(" + ival + ") call returns " + MathBase.intToDouble(ival) + " double value\n"); } }

### `mathIsFinite`

```java
public static int mathIsFinite(int i) throws OException
```

The function returns TRUE if the value passed as an argument can be used in further computations. If the function returned FALSE then the value that was passed to it was a result of division by 0 and should not be used for computing of dependant values. The integer non finite value is just a convenience flag that represents the fact that a division by 0 has been detected in OpenJVS and the result has been assigned to an integer variable. This functionality is only available if AB_AVS_EXIT_ON_DIVISION_BY_ZERO is set to FALSE (V80R2 and above) Prerequisites: AB_AVS_EXIT_ON_DIVISION_BY_ZERO is TRUE by default. Starting V80R2 the script will exit with Failure if division by 0 is detected. In all prior versions it will exit with Success if division by 0 is detected. Context: The behavior is totally controlled by AB_AVS_EXIT_ON_DIVISION_BY_ZERO environment variable GUI: Admininistration Manager / System Wide Configuration screen MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- i - int , test_value is tested by the function.

**Throws**
- OException

**AvsFunction:** SCRIPT_MATH_IsFiniteInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; OConsole.oprint("Start...\n"); i = 2/0; // will exit if AB_AVS_EXIT_ON_DIVISION_BY_ZERO is 1 if (MathBase.mathIsFinite(i) == 0) OConsole.oprint("i "+ i + " is not finite..\n"); OConsole.oprint("Finish...\n"); Util.exitFail(); } }

### `mathIsFinite`

```java
public static int mathIsFinite(double d) throws OException
```

The function returns TRUE if the value passed as an argument can be used in further computations. If the function returned FALSE then the value that was passed to it was a result of division by 0 and should not be used for computing of dependant values. This functionality is only available if AB_AVS_EXIT_ON_DIVISION_BY_ZERO is set to FALSE (V80R2 and above) Prerequisites: AB_AVS_EXIT_ON_DIVISION_BY_ZERO is TRUE by default. Starting V80R2 the script will exit with Failure if division by 0 is detected. In all prior versions it will exit with Success if division by 0 is detected. Context: The behavior is totally controlled by AB_AVS_EXIT_ON_DIVISION_BY_ZERO environment variable Security: In order for the system to retrieve consistent results, the AB_AVS_EXIT_ON_DIVISION_BY_ZERO variable must be set globally for all users If the rule is not enforsed the script results may vary depending on the environment settings of the run site GUI: Admininistration Manager / System Wide Configuration screen MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - double , test_value is tested by the function.

**Throws**
- OException

**AvsFunction:** SCRIPT_MATH_IsFiniteDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double d; OConsole.oprint("Start...\n"); d = 2.0/0.0; // will exit if AB_AVS_EXIT_ON_DIVISION_BY_ZERO is 1 if (MathBase.mathIsFinite(d) == 0){ OConsole.oprint("d "+ d + " is not finite..\n"); } OConsole.oprint("Finish...\n"); Util.exitFail(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int iValue = -4; double dValue = -5.0; OConsole.oprint("\nAbsolute value of [" + iValue + "] is [" + MathBase.abs(iValue) + "]"); OConsole.oprint("\nAbsolute value of [" + dValue + "] is [" + MathBase.abs(dValue) + "]"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int random_integer; double random_double; String random_string; MathBase.rngSetSeed(); random_integer = MathBase.rngInt(); random_double = MathBase.rngDouble(); random_string = MathBase.rngString(5); // 5 Character String } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int random_integer; double random_double; String random_string; MathBase.rngSetSeed(500); random_integer = MathBase.rngInt(); random_double = MathBase.rngDouble(); random_string = MathBase.rngString(5); // 5 Character String } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int RandomInt; RandomInt = MathBase.rngInt(); OConsole.oprint ("\n" + RandomInt); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int RandomInt; RandomInt = MathBase.rngInt(500); OConsole.oprint ("\n" + RandomInt); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double DblRandom; DblRandom = MathBase.rngDouble(); OConsole.oprint ("\n" + DblRandom); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double DblRandom; DblRandom = MathBase.rngDouble(500); OConsole.oprint ("\n" + DblRandom); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String RandomString; RandomString = MathBase.rngString(); OConsole.oprint ("\n" + RandomString); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String RandomString; RandomString = MathBase.rngString(7); OConsole.oprint ("\n" + RandomString); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find the inverse cumulative normal corresponding to the 5% or .05 percentile in the normal distribution: //-1.64554865 = MathBase.normalinverse(.05) //The 5% percentile or 95% confidence level corresponds to -1.64554865 standard deviations in the normal distribution.. double result; result = MathBase.normalinverse(.05); OConsole.oprint (result); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following script interpolates where the double y2 would occur, corresponding //to the (middle) Julian date of 37550. The result is 4.5 int x1 = 37500, x2 = 37550, x3 = 37800; double y1 = 4.0, y3 = 7.0, result; result = MathBase.mathLinearInterp(x1, x2, x3, y1, y3); OConsole.oprint ("\n" + result); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following script interpolates, using a log-linear method, //where the double y2 would occur, corresponding //to the (middle) Julian date of 37550. The result is 4.39102. int x1 = 37500, x2 = 37550, x3 = 37800; double y1 = 4.0, y3 = 7.0, result; result = MathBase.mathLogLinearInterp(x1, x2, x3, y1, y3); OConsole.oprint ("\n" + result); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\niif((4 < 3)?1:0, 4, 3) is " + MathBase.iif((4 < 3)?1:0, 4.0, 3.0) + "\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double a, b, average; a = 100.0; b = 50.0; average = MathBase.avg(a, b); OConsole.oprint("\nThe Average of {" + a + ", " + b + "} is " + average); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double a, b, c, average; a = 100.0; b = 50.0; c = 75.0; average = MathBase.avg(a, b, c); OConsole.oprint("\nThe Average of {" + a + ", " + b + ", " + c + "} is " + average); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double a, b, c, d, average; a = 100.0; b = 50.0; c = 75.0; d = 87.0; average = MathBase.avg(a, b, c, d); OConsole.oprint("\nThe Average of {" + a + ", " + b + ", " + c + ", " + d + "} is " + average); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double a, b, c, d, e, average; a = 100.0; b = 50.0; c = 75.0; d = 87.0; e = 75.0; average = MathBase.avg(a, b, c, d, e); OConsole.oprint("\nThe Average of {" + a + ", " + b + ", " + c + ", " + d + ", " + e + "} is " + average); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double a, b, c, d, e, f, average; a = 100.0; b = 50.0; c = 75.0; d = 87.0; e = 75.0; f = 200.0; average = MathBase.avg(a, b, c, d, e, f); OConsole.oprint("\nThe Average of {" + a + ", " + b + ", " + c + ", " + d + ", " + e + ", " + f + "} is " + average); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double num_one, num_two, least; num_one = 100; num_two = 90; least = MathBase.min(num_one, num_two); OConsole.oprint (num_two); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double num_one, num_two, num_three, least; num_one = 100; num_two = 90; num_three = 80; least = MathBase.min(num_one, num_two, num_three); OConsole.oprint (least); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double num_one, num_two, num_three, num_four, least; num_one = 100; num_two = 90; num_three = 80; num_four = 70; least = MathBase.min(num_one, num_two, num_three, num_four); OConsole.oprint (least); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double num_one, num_two, num_three, num_four, num_five, least; num_one = 100; num_two = 90; num_three = 80; num_four = 70; num_five = 60; least = MathBase.min(num_one, num_two, num_three, num_four, num_five); OConsole.oprint (least); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double num_one, num_two, num_three, num_four, num_five, num_six, least; num_one = 100; num_two = 90; num_three = 80; num_four = 70; num_five = 60; num_six = 50; least = MathBase.min(num_one, num_two, num_three, num_four, num_five, num_six); OConsole.oprint (least); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double double_one, double_two, double_greater; double_one = 1.4731; double_two = 2.4731; double_greater = MathBase.max(double_one, double_two); OConsole.oprint (double_greater); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double double_one, double_two, double_three, double_greater; double_one = 1.4731; double_two = 2.4737; double_three = -46.2; double_greater = MathBase.max(double_one, double_two, double_three); OConsole.oprint (double_greater); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double double_one, double_two, double_three, double_four, double_greater; double_one = 1.4731; double_two = 2.4737; double_three = -46.2; double_four = 155.55; double_greater = MathBase.max(double_one, double_two, double_three, double_four); OConsole.oprint (double_greater); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double double_one, double_two, double_three, double_four, double_five, double_greater; double_one = 1.4731; double_two = 2.4737; double_three = -46.2; double_four = 144.55; double_five = 246.2; double_greater = MathBase.max(double_one, double_two, double_three, double_four, double_five); OConsole.oprint (double_greater); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double double_one, double_two, double_three, double_four, double_five, double_six, double_greater; double_one = 1.4731; double_two = 2.4737; double_three = -46.2; double_four = 144.55; double_five = 246.2; double_six = 247.2; double_greater = MathBase.max(double_one, double_two, double_three, double_four, double_five, double_six); OConsole.oprint (double_greater); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dval, rval; dval = 1.234567; rval = MathBase.round(dval, 3); OConsole.oprint("\nOriginal double: "); OConsole.oprint(dval); OConsole.oprint("\nRounded to 0 (default) decimal places: "); OConsole.oprint(rval); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dval, rval; dval = 1.234567; rval = MathBase.round(dval, 3); OConsole.oprint("\nOriginal double: "); OConsole.oprint(dval); OConsole.oprint("\nRounded to 3 decimal places: "); OConsole.oprint(rval); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dval, rval; dval = 1.234567; rval = MathBase.round(dval, 3, 3); OConsole.oprint("\nOriginal double: "); OConsole.oprint(dval); OConsole.oprint("\nRounded down to 3 decimal places: "); OConsole.oprint(rval); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This script creates a double value, and then truncates it, removing any numbers that //are 3 or more places to the right of the decimal point. double dbl_to_truncate, truncated_dbl; dbl_to_truncate = 5.559999999; truncated_dbl = MathBase.truncate(dbl_to_truncate); OConsole.oprint ("\nBefore truncation: " + dbl_to_truncate); OConsole.oprint ("\nAfter truncation: " + truncated_dbl); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This script creates a double value, and then truncates it, removing any numbers that //are 3 or more places to the right of the decimal point. double dbl_to_truncate, truncated_dbl; dbl_to_truncate = 5.559999999; truncated_dbl = MathBase.truncate(dbl_to_truncate, 2); OConsole.oprint ("\nBefore truncation: " + dbl_to_truncate); OConsole.oprint ("\nAfter truncation: " + truncated_dbl); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following example yields the result of 3 to the 4th //power (the actual result is 81). double result, a, b; a = 3; b = 4; result = MathBase.mathPower(a, b); OConsole.oprint ("\n" + result); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = Util.NULL_TABLE; double value; for (int row = 1; row <= t.getNumRows(); row++){ value = t.getDouble(5, row); value = MathBase.mathExp(value); t.setDouble(5, row, value); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = Util.NULL_TABLE; double value; for (int row = 1; row <= t .getNumRows(); row++){ value = t.getDouble(5, row); value = MathBase.mathLog(value); t.setDouble(5, row, value); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = Util.NULL_TABLE; double value; for (int row = 1; row <= t .getNumRows(); row++){ value = t.getDouble(5, row); value = MathBase.mathLog10(value); t.setDouble(5, row, value); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double x = .5, y; y = MathBase.mathNormal(x); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dA; int iA; dA = 100.5043; iA = MathBase.doubleToInt(dA); OConsole.oprint("\nThe Integer value of " + dA + " is " + iA); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ival = 1; OConsole.oprint("\nIntToDouble(" + ival + ") call returns " + MathBase.intToDouble(ival) + " double value\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; OConsole.oprint("Start...\n"); i = 2/0; // will exit if AB_AVS_EXIT_ON_DIVISION_BY_ZERO is 1 if (MathBase.mathIsFinite(i) == 0) OConsole.oprint("i "+ i + " is not finite..\n"); OConsole.oprint("Finish...\n"); Util.exitFail(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double d; OConsole.oprint("Start...\n"); d = 2.0/0.0; // will exit if AB_AVS_EXIT_ON_DIVISION_BY_ZERO is 1 if (MathBase.mathIsFinite(d) == 0){ OConsole.oprint("d "+ d + " is not finite..\n"); } OConsole.oprint("Finish...\n"); Util.exitFail(); } }
```

## Provenance

Embedded pages: `MathBase.html`, `MathBase_1.html`
