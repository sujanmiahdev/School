import { NextResponse } from "next/server";

// Demo database data
const attendanceDB: any = {
  "2025-1": {
    present: 20,
    absent: 5,
    late: 3,
    holidays: 3,
    statusMap: {
      2: "absent",
      5: "late",
      9: "present",
      16: "late",
      23: "present",
      30: "present"
    }
  },

  "2025-2": {
    present: 18,
    absent: 4,
    late: 5,
    holidays: 2,
    statusMap: {
      3: "present",
      9: "absent",
      13: "late",
      17: "present",
      25: "late"
    }
  }
};

export async function GET(req: Request, { params }: any) {
  const { year, month } = params;
  const key = `${year}-${month}`;

  const data = attendanceDB[key] || {
    present: 0,
    absent: 0,
    late: 0,
    holidays: 0,
    statusMap: {}
  };

  return NextResponse.json(data);
}
