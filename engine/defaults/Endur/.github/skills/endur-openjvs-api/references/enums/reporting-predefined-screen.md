# ReportingPredefinedScreen

**Package:** `com.olf.openjvs.treasury_dashboard.enums`  
**Kind:** enum  
**Declaration:** `public enum ReportingPredefinedScreen extends java.lang.Enum< ReportingPredefinedScreen >`

No class-level description documented.

## Constants

- `ReportingPredefinedScreen_BalancesSummary`
- `ReportingPredefinedScreen_BusinessUnitBalanceDetailsByCurrency`
- `ReportingPredefinedScreen_BusinessUnitForecastBalancesByBank`
- `ReportingPredefinedScreen_BusinessUnitForecastDetails`
- `ReportingPredefinedScreen_BusinessUnitViewByBank_DEPRECATED`
- `ReportingPredefinedScreen_BusinessUnitViewByCashFlowType_DEPRECATED`
- `ReportingPredefinedScreen_CashManagementView_DEPRECATED`
- `ReportingPredefinedScreen_CashPositionView_DEPRECATED`
- `ReportingPredefinedScreen_CashPositionViewByBusinessUnit`
- `ReportingPredefinedScreen_CashPositionViewByPool`
- `ReportingPredefinedScreen_None`
- `ReportingPredefinedScreen_PartyGroupBalanceDetailsByCurrency`
- `ReportingPredefinedScreen_PartyGroupForecastDetails`
- `ReportingPredefinedScreen_TransactionsView`

## Constructors

None documented.

## Methods

### `values`

```java
public static ReportingPredefinedScreen [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ReportingPredefinedScreen c : ReportingPredefinedScreen.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ReportingPredefinedScreen valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

Gets the integer representation of the enumeration

**Returns:** The integer value

### `jvsValue`

```java
public final int jvsValue()
```

Gets the integer representation of the enumeration

**Returns:** The integer value

### `fromInt`

```java
public static ReportingPredefinedScreen fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (ReportingPredefinedScreen c : ReportingPredefinedScreen.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ReportingPredefinedScreen.html`, `ReportingPredefinedScreen_1.html`
